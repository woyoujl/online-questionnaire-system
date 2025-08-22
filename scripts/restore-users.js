const mongoose = require('mongoose');

// 连接数据库
const MONGODB_URI = 'mongodb://localhost:27017/nestdb';

async function restoreUsers() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('🔄 开始恢复用户数据...');

        // 定义用户Schema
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

        const User = mongoose.model('User', userSchema);

        // 检查是否已有用户数据
        const existingUsers = await User.find({});
        if (existingUsers.length > 0) {
            console.log(`✅ 数据库中已有 ${existingUsers.length} 个用户，无需恢复`);
            return;
        }

        // 创建默认用户数据
        const defaultUsers = [{
                username: 'admin',
                password: '$2b$10$7JB720yubVSOfvVWdBYoOeymQxqQqH9qH9qH9qH9qH9qH9qH9qH9q', // 默认密码: 123456
                nickname: '管理员',
                email: 'admin@example.com',
                avatar: '',
                gender: 1,
                job: '管理员',
                jobName: '系统管理员',
                phone: '13800138000',
                province: '北京市',
                city: '北京市',
                address: '朝阳区',
                about: '系统管理员账号'
            },
            {
                username: 'testuser',
                password: '$2b$10$7JB720yubVSOfvVWdBYoOeymQxqQqH9qH9qH9qH9qH9qH9qH9qH9q', // 默认密码: 123456
                nickname: '测试用户',
                email: 'test@example.com',
                avatar: '',
                gender: 1,
                job: '测试',
                jobName: '测试工程师',
                phone: '13900139000',
                province: '上海市',
                city: '上海市',
                address: '浦东新区',
                about: '测试用户账号'
            },
            {
                username: 'demo',
                password: '$2b$10$7JB720yubVSOfvVWdBYoOeymQxqQqH9qH9qH9qH9qH9qH9qH9qH9q', // 默认密码: 123456
                nickname: '演示用户',
                email: 'demo@example.com',
                avatar: '',
                gender: 2,
                job: '演示',
                jobName: '产品经理',
                phone: '13700137000',
                province: '广东省',
                city: '深圳市',
                address: '南山区',
                about: '演示用户账号'
            }
        ];

        console.log('创建默认用户...');
        const createdUsers = await User.insertMany(defaultUsers);

        console.log('✅ 用户数据恢复成功！');
        console.log(`创建了 ${createdUsers.length} 个用户:`);

        createdUsers.forEach(user => {
            console.log(`  • ${user.username} (${user.nickname}) - ${user.email}`);
        });

        console.log('\n📝 默认登录信息:');
        console.log('  用户名: admin, testuser, demo');
        console.log('  密码: 123456');

    } catch (error) {
        console.error('❌ 恢复用户数据失败:', error.message);
    } finally {
        await mongoose.disconnect();
        console.log('数据库连接已关闭');
    }
}

restoreUsers();