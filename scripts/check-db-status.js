const mongoose = require('mongoose');

// 连接数据库
const MONGODB_URI = 'mongodb://localhost:27017/nestdb';

async function checkDbStatus() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('🔍 检查数据库状态...');

        // 定义Schema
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

        const answerSchema = new mongoose.Schema({
            questionId: { type: String, required: true },
            answerList: [{
                componentId: String,
                value: String
            }]
        });

        const userSchema = new mongoose.Schema({
            username: { type: String, required: true, unique: true },
            password: { type: String, required: true },
            nickname: String,
            email: String,
            avatar: String,
            gender: Number,
            job: String,
            jobName: String,
            phone: String,
            province: String,
            city: String,
            address: String,
            about: String
        }, { timestamps: true });

        const Question = mongoose.model('Question', questionSchema);
        const Answer = mongoose.model('Answer', answerSchema);
        const User = mongoose.model('User', userSchema);

        // 检查用户数据
        const users = await User.find({});
        console.log(`\n👥 用户数据: ${users.length} 个用户`);
        users.forEach(user => {
            console.log(`  • ${user.username} (${user.nickname || '未设置昵称'})`);
        });

        // 检查问卷数据
        const questions = await Question.find({});
        console.log(`\n📋 问卷数据: ${questions.length} 个问卷`);
        
        const questionsByAuthor = {};
        questions.forEach(question => {
            if (!questionsByAuthor[question.author]) {
                questionsByAuthor[question.author] = [];
            }
            questionsByAuthor[question.author].push(question);
        });

        Object.keys(questionsByAuthor).forEach(author => {
            console.log(`  • ${author}: ${questionsByAuthor[author].length} 个问卷`);
            questionsByAuthor[author].forEach(q => {
                console.log(`    - ${q.title}`);
            });
        });

        // 检查答案数据
        const answers = await Answer.find({});
        console.log(`\n📝 答案数据: ${answers.length} 条答案`);
        
        const answersByQuestion = {};
        answers.forEach(answer => {
            if (!answersByQuestion[answer.questionId]) {
                answersByQuestion[answer.questionId] = 0;
            }
            answersByQuestion[answer.questionId]++;
        });

        console.log('答案分布:');
        Object.keys(answersByQuestion).forEach(questionId => {
            const question = questions.find(q => q._id.toString() === questionId);
            const title = question ? question.title : '未知问卷';
            console.log(`  • ${title}: ${answersByQuestion[questionId]} 条答案`);
        });

        // 检查是否有完整的问卷（有标题、有组件）
        const completeQuestions = questions.filter(q => 
            q.title && 
            q.title !== '问卷标题' + Date.now() && 
            q.componentList && 
            q.componentList.length > 0
        );

        console.log(`\n✅ 完整问卷: ${completeQuestions.length} 个`);
        completeQuestions.forEach(q => {
            console.log(`  • ${q.title} (${q.author}) - ${q.componentList.length} 个组件`);
        });

    } catch (error) {
        console.error('❌ 检查数据库状态失败:', error.message);
    } finally {
        await mongoose.disconnect();
        console.log('数据库连接已关闭');
    }
}

checkDbStatus();
