const axios = require('axios');

// 配置
const BASE_URL = 'http://localhost:3000/api';
const QUESTION_ID = '68a6db88c0f477a6f5550233'; // 替换为你的问卷ID

// 模拟数据
const educationOptions = [
    '高中', '大专', '本科（双非）', '本科（211）', '本科（985）',
    '硕士', '博士', '其他'
];

const salaryOptions = [
    { value: 'item1', text: '5k以下' },
    { value: 'item2', text: '5k-10k' },
    { value: 'item3', text: '10k-15k' },
    { value: 'item4', text: '15k-20k' },
    { value: 'item5', text: '20k以上' }
];

const techOptions = [
    { value: 'item1', text: 'Vue' },
    { value: 'item2', text: 'React' },
    { value: 'item3', text: 'Angular' },
    { value: 'item4', text: 'Node.js' },
    { value: 'item5', text: 'Python' },
    { value: 'item6', text: 'Java' }
];

const remarkOptions = [
    '希望有良好的工作环境',
    '希望有学习机会',
    '希望有晋升空间',
    '希望有合理的薪资',
    '希望有团队合作',
    '希望有技术挑战',
    '希望有工作生活平衡',
    '希望有远程工作机会',
    '希望有福利待遇',
    '希望有培训机会'
];

// 随机选择函数
function randomChoice(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

// 随机选择多个选项（用于多选）
function randomMultipleChoice(arr, min = 1, max = 3) {
    const count = Math.floor(Math.random() * (max - min + 1)) + min;
    const shuffled = [...arr].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}

// 生成单个答案数据
function generateAnswer() {
    const education = randomChoice(educationOptions);
    const salary = randomChoice(salaryOptions);
    const techChoices = randomMultipleChoice(techOptions, 1, 4);
    const remark = randomChoice(remarkOptions);

    return {
        questionId: QUESTION_ID,
        YFYasueXjSNLuUEJPBded: education,
        H8y9i0jqwU8DMiAvQYTpU: salary.value,
        '4_fw1gscsoYUe_un8mb5L': techChoices.map(t => t.value).join(','),
        C8eJA52JKD1rVWWSM3LZm: remark
    };
}

// 批量提交答案
async function submitAnswers(count = 100) {
    console.log(`开始生成 ${count} 条测试数据...`);

    const promises = [];
    const batchSize = 10; // 每批提交10个

    for (let i = 0; i < count; i += batchSize) {
        const batch = [];
        for (let j = 0; j < Math.min(batchSize, count - i); j++) {
            batch.push(generateAnswer());
        }

        const batchPromises = batch.map(async(answer, index) => {
            try {
                const response = await axios.post(`${BASE_URL}/answer`, answer);
                console.log(`✓ 提交第 ${i + index + 1} 条数据成功`);
                return response.data;
            } catch (error) {
                console.error(`✗ 提交第 ${i + index + 1} 条数据失败:`, error.message);
                return null;
            }
        });

        promises.push(...batchPromises);

        // 添加延迟，避免请求过于频繁
        if (i + batchSize < count) {
            await new Promise(resolve => setTimeout(resolve, 100));
        }
    }

    const results = await Promise.all(promises);
    const successCount = results.filter(r => r !== null).length;

    console.log(`\n数据生成完成！`);
    console.log(`成功提交: ${successCount} 条`);
    console.log(`失败: ${count - successCount} 条`);

    return results;
}

// 主函数
async function main() {
    const count = process.argv[2] ? parseInt(process.argv[2]) : 100;

    if (isNaN(count) || count <= 0) {
        console.error('请提供有效的数量参数，例如: node generate-test-data.js 100');
        process.exit(1);
    }

    try {
        await submitAnswers(count);
    } catch (error) {
        console.error('脚本执行失败:', error.message);
        process.exit(1);
    }
}

// 运行脚本
if (require.main === module) {
    main();
}

module.exports = { generateAnswer, submitAnswers };