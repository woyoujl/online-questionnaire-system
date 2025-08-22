const mongoose = require('mongoose');

// 连接数据库
const MONGODB_URI = 'mongodb://localhost:27017/nestdb';
mongoose.connect(MONGODB_URI);

// 直接使用现有的Schema（不重新定义）
const Question = mongoose.model('Question');
const Answer = mongoose.model('Answer');

// 简化的问卷模板
const simpleTemplates = [{
        title: '员工满意度调查问卷',
        desc: '为了提升公司管理水平和员工工作体验，特此开展员工满意度调查',
        author: 'HR部门',
        isPublished: true,
        componentList: [{
                fe_id: 'title_1',
                type: 'questionTitle',
                title: '员工满意度调查',
                isHidden: false,
                isLocked: false,
                props: { text: '员工满意度调查', level: 1, isCenter: true }
            },
            {
                fe_id: 'radio_1',
                type: 'questionRadio',
                title: '您对目前的工作岗位满意度如何？',
                isHidden: false,
                isLocked: false,
                props: {
                    title: '您对目前的工作岗位满意度如何？',
                    options: [
                        { value: 'item1', text: '非常满意' },
                        { value: 'item2', text: '比较满意' },
                        { value: 'item3', text: '一般' },
                        { value: 'item4', text: '不太满意' },
                        { value: 'item5', text: '非常不满意' }
                    ],
                    value: '',
                    isVertical: false
                }
            },
            {
                fe_id: 'checkbox_1',
                type: 'questionCheckbox',
                title: '您最看重公司的哪些方面？（多选）',
                isHidden: false,
                isLocked: false,
                props: {
                    title: '您最看重公司的哪些方面？（多选）',
                    list: [
                        { value: 'item1', text: '薪资福利' },
                        { value: 'item2', text: '工作环境' },
                        { value: 'item3', text: '发展机会' },
                        { value: 'item4', text: '团队氛围' }
                    ],
                    value: []
                }
            }
        ]
    },
    {
        title: '产品用户体验调查',
        desc: '为了提升产品用户体验，收集用户反馈',
        author: '产品部门',
        isPublished: true,
        componentList: [{
                fe_id: 'title_1',
                type: 'questionTitle',
                title: '产品用户体验调查',
                isHidden: false,
                isLocked: false,
                props: { text: '产品用户体验调查', level: 1, isCenter: true }
            },
            {
                fe_id: 'radio_1',
                type: 'questionRadio',
                title: '您使用我们产品的频率是？',
                isHidden: false,
                isLocked: false,
                props: {
                    title: '您使用我们产品的频率是？',
                    options: [
                        { value: 'item1', text: '每天使用' },
                        { value: 'item2', text: '每周使用' },
                        { value: 'item3', text: '每月使用' },
                        { value: 'item4', text: '偶尔使用' }
                    ],
                    value: '',
                    isVertical: false
                }
            },
            {
                fe_id: 'checkbox_1',
                type: 'questionCheckbox',
                title: '您最喜欢我们产品的哪些功能？（多选）',
                isHidden: false,
                isLocked: false,
                props: {
                    title: '您最喜欢我们产品的哪些功能？（多选）',
                    list: [
                        { value: 'item1', text: '界面设计' },
                        { value: 'item2', text: '操作便捷性' },
                        { value: 'item3', text: '功能完整性' },
                        { value: 'item4', text: '响应速度' }
                    ],
                    value: []
                }
            }
        ]
    }
];

// 生成答案数据
function generateAnswer(questionId, componentList) {
    const answerList = [];

    componentList.forEach(component => {
        if (component.type === 'questionTitle') return;

        let value = '';

        if (component.type === 'questionRadio') {
            const options = component.props.options || component.props.list || [];
            if (options.length > 0) {
                const randomOption = options[Math.floor(Math.random() * options.length)];
                value = randomOption.value;
            }
        } else if (component.type === 'questionCheckbox') {
            const options = component.props.options || component.props.list || [];
            if (options.length > 0) {
                const count = Math.floor(Math.random() * 2) + 1; // 1-2个选项
                const shuffled = [...options].sort(() => 0.5 - Math.random());
                const selected = shuffled.slice(0, count);
                value = selected.map(option => option.value).join(',');
            }
        }

        if (value) {
            answerList.push({
                componentId: component.fe_id,
                value: value
            });
        }
    });

    return {
        questionId: questionId,
        answerList: answerList
    };
}

// 创建问卷和生成数据
async function createAndGenerate() {
    console.log('🚀 开始创建简化的问卷模板和数据...\n');

    try {
        const createdQuestions = [];

        // 创建问卷
        for (const template of simpleTemplates) {
            try {
                const question = new Question(template);
                const savedQuestion = await question.save();
                createdQuestions.push({
                    id: savedQuestion._id.toString(),
                    title: savedQuestion.title,
                    componentList: savedQuestion.componentList
                });
                console.log(`✅ 创建问卷: ${savedQuestion.title} (ID: ${savedQuestion._id})`);
            } catch (error) {
                console.error(`❌ 创建问卷失败: ${template.title}`, error.message);
            }
        }

        if (createdQuestions.length === 0) {
            console.log('❌ 没有成功创建任何问卷');
            return;
        }

        console.log(`\n📊 开始生成答案数据...`);

        // 为每个问卷生成答案数据
        for (const question of createdQuestions) {
            console.log(`\n📋 正在为 "${question.title}" 生成数据...`);

            const batchSize = 50;
            const totalCount = 100; // 每个问卷生成100条数据
            let totalInserted = 0;

            for (let i = 0; i < totalCount; i += batchSize) {
                const currentBatchSize = Math.min(batchSize, totalCount - i);
                const batch = [];

                for (let j = 0; j < currentBatchSize; j++) {
                    batch.push(generateAnswer(question.id, question.componentList));
                }

                try {
                    const result = await Answer.insertMany(batch);
                    totalInserted += result.length;
                    console.log(`  ✓ 插入第 ${i + 1}-${i + result.length} 条数据成功`);
                } catch (error) {
                    console.error(`  ✗ 插入数据失败:`, error.message);
                }

                // 添加延迟
                if (i + batchSize < totalCount) {
                    await new Promise(resolve => setTimeout(resolve, 50));
                }
            }

            console.log(`✅ "${question.title}" 完成，生成了 ${totalInserted} 条答案数据`);
        }

        console.log('\n🎉 所有数据生成完成！');
        console.log('='.repeat(50));
        console.log('📊 生成结果总结：');
        createdQuestions.forEach(q => {
            console.log(`  • ${q.title}: 100 条答案`);
        });
        console.log(`\n📈 总计：${createdQuestions.length} 个问卷，${createdQuestions.length * 100} 条答案数据`);

    } catch (error) {
        console.error('❌ 生成过程中出现错误:', error.message);
    } finally {
        await mongoose.disconnect();
        console.log('数据库连接已关闭');
    }
}

// 运行脚本
createAndGenerate();