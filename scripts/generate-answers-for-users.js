const mongoose = require('mongoose');

// 连接数据库
const MONGODB_URI = 'mongodb://localhost:27017/nestdb';

async function generateAnswersForUsers() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('🔄 开始为用户问卷生成答案数据...');

        // 定义答案Schema
        const answerSchema = new mongoose.Schema({
            questionId: { type: String, required: true },
            answerList: [{
                componentId: String,
                value: String
            }]
        });

        // 定义问卷Schema
        const questionSchema = new mongoose.Schema({
            title: { type: String, required: true },
            desc: String,
            js: String,
            css: String,
            isPublished: { type: Boolean, default: false },
            isStar: { type: Boolean, default: false },
            isDeleted: { type: Boolean, default: false },
            author: { type: String, required: true },
            componentList: [{
                fe_id: String,
                type: String,
                title: String,
                isHidden: { type: Boolean, default: false },
                isLocked: { type: Boolean, default: false },
                props: mongoose.Schema.Types.Mixed
            }]
        }, {
            timestamps: true,
            collection: 'questions'
        });

        const Question = mongoose.model('Question', questionSchema);
        const Answer = mongoose.model('Answer', answerSchema);

        // 获取所有问卷
        const questions = await Question.find({});
        console.log(`📊 找到 ${questions.length} 个问卷`);

        const generatedAnswers = [];

        for (const question of questions) {
            console.log(`\n📝 为问卷 "${question.title}" 生成答案数据...`);
            
            // 根据问卷类型生成不同数量的答案
            let answerCount = 0;
            if (question.title.includes('员工满意度')) {
                answerCount = 80;
            } else if (question.title.includes('产品用户体验')) {
                answerCount = 120;
            } else if (question.title.includes('客户服务')) {
                answerCount = 60;
            } else if (question.title.includes('市场调研')) {
                answerCount = 100;
            } else if (question.title.includes('学习效果')) {
                answerCount = 90;
            } else if (question.title.includes('餐厅满意度')) {
                answerCount = 70;
            } else {
                answerCount = 50;
            }

            const answers = [];
            
            for (let i = 0; i < answerCount; i++) {
                const answerList = [];
                
                // 为每个组件生成答案
                for (const component of question.componentList) {
                    if (component.type === 'questionTitle' || component.type === 'questionInfo') {
                        continue; // 跳过标题和信息组件
                    }
                    
                    let value = '';
                    
                    if (component.type === 'questionRadio') {
                        // 单选答案
                        const options = component.props.options || [];
                        if (options.length > 0) {
                            const randomOption = options[Math.floor(Math.random() * options.length)];
                            value = randomOption.value;
                        }
                    } else if (component.type === 'questionCheckbox') {
                        // 多选答案
                        const list = component.props.list || [];
                        if (list.length > 0) {
                            const selectedCount = Math.floor(Math.random() * 3) + 1; // 1-3个选项
                            const shuffled = list.sort(() => 0.5 - Math.random());
                            const selected = shuffled.slice(0, Math.min(selectedCount, list.length));
                            value = selected.map(item => item.value).join(',');
                        }
                    } else if (component.type === 'questionInput') {
                        // 输入框答案
                        if (component.title.includes('年龄')) {
                            value = (Math.floor(Math.random() * 50) + 18).toString(); // 18-67岁
                        } else if (component.title.includes('菜品')) {
                            const dishes = ['宫保鸡丁', '麻婆豆腐', '糖醋里脊', '水煮鱼', '回锅肉', '青椒肉丝', '鱼香肉丝', '红烧肉'];
                            value = dishes[Math.floor(Math.random() * dishes.length)];
                        } else {
                            value = `用户输入_${i + 1}`;
                        }
                    } else if (component.type === 'questionTextarea') {
                        // 文本域答案
                        const suggestions = [
                            '希望增加更多功能',
                            '界面可以更美观一些',
                            '响应速度需要提升',
                            '客服态度很好',
                            '整体体验不错',
                            '建议增加个性化设置',
                            '希望能有更多优惠活动',
                            '产品性价比很高',
                            '服务很周到',
                            '希望能有更好的售后服务'
                        ];
                        value = suggestions[Math.floor(Math.random() * suggestions.length)];
                    }
                    
                    if (value) {
                        answerList.push({
                            componentId: component.fe_id,
                            value: value
                        });
                    }
                }
                
                if (answerList.length > 0) {
                    answers.push({
                        questionId: question._id.toString(),
                        answerList: answerList
                    });
                }
            }
            
            // 批量插入答案
            if (answers.length > 0) {
                try {
                    const insertedAnswers = await Answer.insertMany(answers);
                    generatedAnswers.push({
                        questionTitle: question.title,
                        questionId: question._id.toString(),
                        answerCount: insertedAnswers.length
                    });
                    console.log(`✅ 成功生成 ${insertedAnswers.length} 条答案数据`);
                } catch (error) {
                    console.error(`❌ 插入答案失败: ${error.message}`);
                }
            }
        }

        console.log('\n📊 生成结果统计:');
        console.log(`总共为 ${generatedAnswers.length} 个问卷生成了答案数据`);
        
        let totalAnswers = 0;
        generatedAnswers.forEach(item => {
            console.log(`  • ${item.questionTitle}: ${item.answerCount} 条答案`);
            totalAnswers += item.answerCount;
        });
        
        console.log(`\n总计生成 ${totalAnswers} 条答案数据`);

    } catch (error) {
        console.error('❌ 生成答案数据失败:', error.message);
    } finally {
        await mongoose.disconnect();
        console.log('数据库连接已关闭');
    }
}

generateAnswersForUsers();
