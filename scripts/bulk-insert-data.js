const mongoose = require('mongoose');

// 连接数据库
const MONGODB_URI = 'mongodb://localhost:27017/nestdb';
mongoose.connect(MONGODB_URI);

// 定义Answer Schema
const answerSchema = new mongoose.Schema({
  questionId: { type: String, required: true },
  answerList: [
    {
      componentId: String,
      value: String,
    },
  ],
});

const Answer = mongoose.model('Answer', answerSchema);

// 配置
const QUESTION_ID = '68a6db88c0f477a6f5550233'; // 替换为你的问卷ID

// 模拟数据
const educationOptions = [
  '高中',
  '大专',
  '本科（双非）',
  '本科（211）',
  '本科（985）',
  '硕士',
  '博士',
  '其他',
];

const salaryOptions = [
  { value: 'item1', text: '5k以下' },
  { value: 'item2', text: '5k-10k' },
  { value: 'item3', text: '10k-15k' },
  { value: 'item4', text: '15k-20k' },
  { value: 'item5', text: '20k以上' },
];

const techOptions = [
  { value: 'item1', text: 'Vue' },
  { value: 'item2', text: 'React' },
  { value: 'item3', text: 'Angular' },
  { value: 'item4', text: 'Node.js' },
  { value: 'item5', text: 'Python' },
  { value: 'item6', text: 'Java' },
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
  '希望有培训机会',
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
    answerList: [
      { componentId: 'YFYasueXjSNLuUEJPBded', value: education },
      { componentId: 'H8y9i0jqwU8DMiAvQYTpU', value: salary.value },
      {
        componentId: '4_fw1gscsoYUe_un8mb5L',
        value: techChoices.map((t) => t.value).join(','),
      },
      { componentId: 'C8eJA52JKD1rVWWSM3LZm', value: remark },
    ],
  };
}

// 批量插入数据
async function bulkInsert(count = 1000) {
  console.log(`开始生成 ${count} 条测试数据...`);

  const batchSize = 100; // 每批插入100条
  let totalInserted = 0;

  for (let i = 0; i < count; i += batchSize) {
    const currentBatchSize = Math.min(batchSize, count - i);
    const batch = [];

    for (let j = 0; j < currentBatchSize; j++) {
      batch.push(generateAnswer());
    }

    try {
      const result = await Answer.insertMany(batch);
      totalInserted += result.length;
      console.log(
        `✓ 插入第 ${i + 1}-${i + result.length} 条数据成功 (总计: ${totalInserted})`,
      );
    } catch (error) {
      console.error(
        `✗ 插入第 ${i + 1}-${i + currentBatchSize} 条数据失败:`,
        error.message,
      );
    }

    // 添加延迟，避免数据库压力过大
    if (i + batchSize < count) {
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
  }

  console.log(`\n数据生成完成！`);
  console.log(`成功插入: ${totalInserted} 条`);
  console.log(`失败: ${count - totalInserted} 条`);

  return totalInserted;
}

// 清理数据（可选）
async function clearData() {
  try {
    const result = await Answer.deleteMany({ questionId: QUESTION_ID });
    console.log(`清理了 ${result.deletedCount} 条数据`);
  } catch (error) {
    console.error('清理数据失败:', error.message);
  }
}

// 查看数据统计
async function getStats() {
  try {
    const total = await Answer.countDocuments({ questionId: QUESTION_ID });
    console.log(`问卷 ${QUESTION_ID} 共有 ${total} 条答案数据`);

    // 查看最近的数据
    const recent = await Answer.find({ questionId: QUESTION_ID })
      .sort({ _id: -1 })
      .limit(5);

    console.log('\n最近5条数据:');
    recent.forEach((doc, index) => {
      console.log(`${index + 1}. ID: ${doc._id}`);
      console.log(`   答案: ${JSON.stringify(doc.answerList)}`);
    });
  } catch (error) {
    console.error('获取统计信息失败:', error.message);
  }
}

// 主函数
async function main() {
  const command = process.argv[2];
  const count = process.argv[3] ? parseInt(process.argv[3]) : 1000;

  try {
    switch (command) {
      case 'insert':
        if (isNaN(count) || count <= 0) {
          console.error(
            '请提供有效的数量参数，例如: node bulk-insert-data.js insert 1000',
          );
          process.exit(1);
        }
        await bulkInsert(count);
        break;

      case 'clear':
        await clearData();
        break;

      case 'stats':
        await getStats();
        break;

      default:
        console.log('使用方法:');
        console.log('  node bulk-insert-data.js insert [数量]  - 插入测试数据');
        console.log('  node bulk-insert-data.js clear        - 清理数据');
        console.log('  node bulk-insert-data.js stats        - 查看统计信息');
        console.log('');
        console.log('示例:');
        console.log('  node bulk-insert-data.js insert 1000  - 插入1000条数据');
        console.log('  node bulk-insert-data.js insert 5000  - 插入5000条数据');
    }
  } catch (error) {
    console.error('脚本执行失败:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('数据库连接已关闭');
  }
}

// 运行脚本
if (require.main === module) {
  main();
}

module.exports = { generateAnswer, bulkInsert, clearData, getStats };
