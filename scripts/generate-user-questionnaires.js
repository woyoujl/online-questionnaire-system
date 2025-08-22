const mongoose = require('mongoose');

// 连接数据库
const MONGODB_URI = 'mongodb://localhost:27017/nestdb';

async function generateUserQuestionnaires() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('🔄 开始为用户生成问卷模板...');

        // 定义组件Schema
        const componentSchema = new mongoose.Schema({
            fe_id: String,
            type: String,
            title: String,
            isHidden: { type: Boolean, default: false },
            isLocked: { type: Boolean, default: false },
            props: mongoose.Schema.Types.Mixed
        }, { _id: false });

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
            componentList: [componentSchema]
        }, {
            timestamps: true,
            collection: 'questions'
        });

        const Question = mongoose.model('Question', questionSchema);

        // 问卷模板定义
        const questionnaireTemplates = [{
                title: '员工满意度调查',
                desc: '了解员工对工作环境和公司政策的满意度',
                author: 'admin',
                componentList: [{
                        fe_id: 'title_1',
                        type: 'questionTitle',
                        title: '员工满意度调查',
                        isHidden: false,
                        isLocked: false,
                        props: { text: '员工满意度调查', level: 1, isCenter: true }
                    },
                    {
                        fe_id: 'info_1',
                        type: 'questionInfo',
                        title: '问卷说明',
                        isHidden: false,
                        isLocked: false,
                        props: { title: '问卷说明', desc: '本问卷采用匿名形式，请根据实际情况如实填写。' }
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
                                { text: '非常满意', value: 'option1' },
                                { text: '比较满意', value: 'option2' },
                                { text: '一般', value: 'option3' },
                                { text: '不太满意', value: 'option4' },
                                { text: '非常不满意', value: 'option5' }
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
                                { text: '薪资福利', value: 'item1', checked: false },
                                { text: '工作环境', value: 'item2', checked: false },
                                { text: '发展机会', value: 'item3', checked: false },
                                { text: '团队氛围', value: 'item4', checked: false },
                                { text: '公司文化', value: 'item5', checked: false }
                            ],
                            value: []
                        }
                    },
                    {
                        fe_id: 'textarea_1',
                        type: 'questionTextarea',
                        title: '您对公司有什么建议或意见？',
                        isHidden: false,
                        isLocked: false,
                        props: { title: '您对公司有什么建议或意见？', placeholder: '请输入您的建议...' }
                    }
                ]
            },
            {
                title: '产品用户体验调查',
                desc: '收集用户对产品使用体验的反馈',
                author: 'admin',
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
                                { text: '每天使用', value: 'option1' },
                                { text: '每周使用', value: 'option2' },
                                { text: '每月使用', value: 'option3' },
                                { text: '偶尔使用', value: 'option4' },
                                { text: '从未使用', value: 'option5' }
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
                                { text: '界面设计', value: 'item1', checked: false },
                                { text: '操作便捷', value: 'item2', checked: false },
                                { text: '功能丰富', value: 'item3', checked: false },
                                { text: '性能稳定', value: 'item4', checked: false },
                                { text: '客服支持', value: 'item5', checked: false }
                            ],
                            value: []
                        }
                    },
                    {
                        fe_id: 'input_1',
                        type: 'questionInput',
                        title: '您的年龄段是？',
                        isHidden: false,
                        isLocked: false,
                        props: { title: '您的年龄段是？', placeholder: '请输入您的年龄段' }
                    }
                ]
            },
            {
                title: '客户服务反馈调查',
                desc: '评估客户服务质量和满意度',
                author: 'zhangsan',
                componentList: [{
                        fe_id: 'title_1',
                        type: 'questionTitle',
                        title: '客户服务反馈调查',
                        isHidden: false,
                        isLocked: false,
                        props: { text: '客户服务反馈调查', level: 1, isCenter: true }
                    },
                    {
                        fe_id: 'radio_1',
                        type: 'questionRadio',
                        title: '您对我们客服的态度评价如何？',
                        isHidden: false,
                        isLocked: false,
                        props: {
                            title: '您对我们客服的态度评价如何？',
                            options: [
                                { text: '非常友好', value: 'option1' },
                                { text: '比较友好', value: 'option2' },
                                { text: '一般', value: 'option3' },
                                { text: '不太友好', value: 'option4' },
                                { text: '非常不友好', value: 'option5' }
                            ],
                            value: '',
                            isVertical: false
                        }
                    },
                    {
                        fe_id: 'radio_2',
                        type: 'questionRadio',
                        title: '您的问题是否得到有效解决？',
                        isHidden: false,
                        isLocked: false,
                        props: {
                            title: '您的问题是否得到有效解决？',
                            options: [
                                { text: '完全解决', value: 'option1' },
                                { text: '基本解决', value: 'option2' },
                                { text: '部分解决', value: 'option3' },
                                { text: '未解决', value: 'option4' }
                            ],
                            value: '',
                            isVertical: false
                        }
                    },
                    {
                        fe_id: 'checkbox_1',
                        type: 'questionCheckbox',
                        title: '您通常通过哪些渠道联系我们？（多选）',
                        isHidden: false,
                        isLocked: false,
                        props: {
                            title: '您通常通过哪些渠道联系我们？（多选）',
                            list: [
                                { text: '在线客服', value: 'item1', checked: false },
                                { text: '电话客服', value: 'item2', checked: false },
                                { text: '邮件支持', value: 'item3', checked: false },
                                { text: '社交媒体', value: 'item4', checked: false },
                                { text: '在线论坛', value: 'item5', checked: false }
                            ],
                            value: []
                        }
                    },
                    {
                        fe_id: 'textarea_1',
                        type: 'questionTextarea',
                        title: '您对我们的服务有什么建议？',
                        isHidden: false,
                        isLocked: false,
                        props: { title: '您对我们的服务有什么建议？', placeholder: '请输入您的建议...' }
                    }
                ]
            },
            {
                title: '市场调研问卷',
                desc: '了解目标市场的需求和偏好',
                author: 'zhangsan',
                componentList: [{
                        fe_id: 'title_1',
                        type: 'questionTitle',
                        title: '市场调研问卷',
                        isHidden: false,
                        isLocked: false,
                        props: { text: '市场调研问卷', level: 1, isCenter: true }
                    },
                    {
                        fe_id: 'radio_1',
                        type: 'questionRadio',
                        title: '您的性别是？',
                        isHidden: false,
                        isLocked: false,
                        props: {
                            title: '您的性别是？',
                            options: [
                                { text: '男', value: 'option1' },
                                { text: '女', value: 'option2' },
                                { text: '其他', value: 'option3' }
                            ],
                            value: '',
                            isVertical: false
                        }
                    },
                    {
                        fe_id: 'radio_2',
                        type: 'questionRadio',
                        title: '您的月收入范围是？',
                        isHidden: false,
                        isLocked: false,
                        props: {
                            title: '您的月收入范围是？',
                            options: [
                                { text: '3000元以下', value: 'option1' },
                                { text: '3000-5000元', value: 'option2' },
                                { text: '5000-8000元', value: 'option3' },
                                { text: '8000-12000元', value: 'option4' },
                                { text: '12000元以上', value: 'option5' }
                            ],
                            value: '',
                            isVertical: false
                        }
                    },
                    {
                        fe_id: 'checkbox_1',
                        type: 'questionCheckbox',
                        title: '您最常使用的购物平台是？（多选）',
                        isHidden: false,
                        isLocked: false,
                        props: {
                            title: '您最常使用的购物平台是？（多选）',
                            list: [
                                { text: '淘宝', value: 'item1', checked: false },
                                { text: '京东', value: 'item2', checked: false },
                                { text: '拼多多', value: 'item3', checked: false },
                                { text: '天猫', value: 'item4', checked: false },
                                { text: '其他', value: 'item5', checked: false }
                            ],
                            value: []
                        }
                    },
                    {
                        fe_id: 'input_1',
                        type: 'questionInput',
                        title: '您的年龄是？',
                        isHidden: false,
                        isLocked: false,
                        props: { title: '您的年龄是？', placeholder: '请输入您的年龄' }
                    }
                ]
            },
            {
                title: '学习效果评估问卷',
                desc: '评估在线学习平台的效果和用户体验',
                author: 'admin',
                componentList: [{
                        fe_id: 'title_1',
                        type: 'questionTitle',
                        title: '学习效果评估问卷',
                        isHidden: false,
                        isLocked: false,
                        props: { text: '学习效果评估问卷', level: 1, isCenter: true }
                    },
                    {
                        fe_id: 'radio_1',
                        type: 'questionRadio',
                        title: '您对我们学习平台的总体评价是？',
                        isHidden: false,
                        isLocked: false,
                        props: {
                            title: '您对我们学习平台的总体评价是？',
                            options: [
                                { text: '非常满意', value: 'option1' },
                                { text: '比较满意', value: 'option2' },
                                { text: '一般', value: 'option3' },
                                { text: '不太满意', value: 'option4' },
                                { text: '非常不满意', value: 'option5' }
                            ],
                            value: '',
                            isVertical: false
                        }
                    },
                    {
                        fe_id: 'checkbox_1',
                        type: 'questionCheckbox',
                        title: '您最喜欢我们平台的哪些功能？（多选）',
                        isHidden: false,
                        isLocked: false,
                        props: {
                            title: '您最喜欢我们平台的哪些功能？（多选）',
                            list: [
                                { text: '课程内容丰富', value: 'item1', checked: false },
                                { text: '学习进度跟踪', value: 'item2', checked: false },
                                { text: '互动讨论区', value: 'item3', checked: false },
                                { text: '在线测试', value: 'item4', checked: false },
                                { text: '移动端支持', value: 'item5', checked: false }
                            ],
                            value: []
                        }
                    },
                    {
                        fe_id: 'textarea_1',
                        type: 'questionTextarea',
                        title: '您希望我们增加哪些功能？',
                        isHidden: false,
                        isLocked: false,
                        props: { title: '您希望我们增加哪些功能？', placeholder: '请输入您的建议...' }
                    }
                ]
            },
            {
                title: '餐厅满意度调查',
                desc: '了解顾客对餐厅服务和食物的满意度',
                author: 'zhangsan',
                componentList: [{
                        fe_id: 'title_1',
                        type: 'questionTitle',
                        title: '餐厅满意度调查',
                        isHidden: false,
                        isLocked: false,
                        props: { text: '餐厅满意度调查', level: 1, isCenter: true }
                    },
                    {
                        fe_id: 'radio_1',
                        type: 'questionRadio',
                        title: '您对我们餐厅的整体满意度是？',
                        isHidden: false,
                        isLocked: false,
                        props: {
                            title: '您对我们餐厅的整体满意度是？',
                            options: [
                                { text: '非常满意', value: 'option1' },
                                { text: '比较满意', value: 'option2' },
                                { text: '一般', value: 'option3' },
                                { text: '不太满意', value: 'option4' },
                                { text: '非常不满意', value: 'option5' }
                            ],
                            value: '',
                            isVertical: false
                        }
                    },
                    {
                        fe_id: 'radio_2',
                        type: 'questionRadio',
                        title: '您认为我们的菜品质量如何？',
                        isHidden: false,
                        isLocked: false,
                        props: {
                            title: '您认为我们的菜品质量如何？',
                            options: [
                                { text: '非常好', value: 'option1' },
                                { text: '比较好', value: 'option2' },
                                { text: '一般', value: 'option3' },
                                { text: '不太好', value: 'option4' },
                                { text: '很差', value: 'option5' }
                            ],
                            value: '',
                            isVertical: false
                        }
                    },
                    {
                        fe_id: 'checkbox_1',
                        type: 'questionCheckbox',
                        title: '您最喜欢我们餐厅的哪些方面？（多选）',
                        isHidden: false,
                        isLocked: false,
                        props: {
                            title: '您最喜欢我们餐厅的哪些方面？（多选）',
                            list: [
                                { text: '菜品口味', value: 'item1', checked: false },
                                { text: '服务态度', value: 'item2', checked: false },
                                { text: '环境卫生', value: 'item3', checked: false },
                                { text: '价格合理', value: 'item4', checked: false },
                                { text: '位置便利', value: 'item5', checked: false }
                            ],
                            value: []
                        }
                    },
                    {
                        fe_id: 'input_1',
                        type: 'questionInput',
                        title: '您最常点的菜品是？',
                        isHidden: false,
                        isLocked: false,
                        props: { title: '您最常点的菜品是？', placeholder: '请输入菜品名称' }
                    }
                ]
            }
        ];

        console.log('📝 开始创建问卷模板...');

        const createdQuestions = [];

        for (const template of questionnaireTemplates) {
            try {
                const question = new Question(template);
                const savedQuestion = await question.save();
                createdQuestions.push(savedQuestion);
                console.log(`✅ 创建成功: ${template.title} (作者: ${template.author})`);
            } catch (error) {
                console.error(`❌ 创建失败: ${template.title} - ${error.message}`);
            }
        }

        console.log('\n📊 创建结果统计:');
        console.log(`总共创建了 ${createdQuestions.length} 个问卷模板`);

        // 按作者统计
        const adminQuestions = createdQuestions.filter(q => q.author === 'admin');
        const zhangsanQuestions = createdQuestions.filter(q => q.author === 'zhangsan');

        console.log(`admin 的问卷: ${adminQuestions.length} 个`);
        console.log(`zhangsan 的问卷: ${zhangsanQuestions.length} 个`);

        console.log('\n📋 创建的问卷列表:');
        createdQuestions.forEach((question, index) => {
            console.log(`${index + 1}. ${question.title} (${question.author})`);
        });

    } catch (error) {
        console.error('❌ 生成问卷模板失败:', error.message);
    } finally {
        await mongoose.disconnect();
        console.log('数据库连接已关闭');
    }
}

generateUserQuestionnaires();