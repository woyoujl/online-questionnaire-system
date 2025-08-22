#!/usr/bin/env node

/**
 * 问卷系统测试数据生成示例
 * 
 * 这个脚本展示了如何使用各种数据生成功能
 */

const { generateAllTemplates } = require('./generate-all-templates');
const { createQuestionTemplates, generateAnswersForQuestion } = require('./multi-question-templates');

async function runExample() {
    console.log('🎯 问卷系统测试数据生成示例');
    console.log('='.repeat(60));

    try {
        // 示例1：一键生成所有模板和数据
        console.log('\n📋 示例1：一键生成所有问卷模板和测试数据');
        console.log('-'.repeat(50));
        console.log('这将创建4个不同类型的问卷模板，并生成650条测试数据');
        console.log('包含：员工满意度、产品体验、客服反馈、市场调研');

        const shouldRun = await askQuestion('是否运行示例1？(y/n): ');
        if (shouldRun) {
            await generateAllTemplates();
        }

        // 示例2：分步创建和生成数据
        console.log('\n📋 示例2：分步创建问卷模板');
        console.log('-'.repeat(50));
        console.log('先创建模板，然后为特定问卷生成数据');

        const shouldRun2 = await askQuestion('是否运行示例2？(y/n): ');
        if (shouldRun2) {
            console.log('\n🔧 创建问卷模板...');
            const createdQuestions = await createQuestionTemplates();

            if (Object.keys(createdQuestions).length > 0) {
                const firstQuestionId = Object.values(createdQuestions)[0];
                console.log(`\n📊 为第一个问卷生成50条测试数据...`);
                await generateAnswersForQuestion(firstQuestionId, 50);
            }
        }

        // 示例3：查看使用说明
        console.log('\n📋 示例3：查看详细使用说明');
        console.log('-'.repeat(50));
        showUsageInstructions();

        console.log('\n✅ 示例运行完成！');
        console.log('\n💡 提示：');
        console.log('• 运行示例后，可以在前端查看问卷列表和统计结果');
        console.log('• 使用 "node scripts/generate-all-templates.js clear" 清理测试数据');
        console.log('• 查看 README.md 获取更多使用说明');

    } catch (error) {
        console.error('❌ 示例运行失败:', error.message);
    }
}

function showUsageInstructions() {
    console.log('📖 详细使用说明：');
    console.log('');
    console.log('1. 一键生成所有数据：');
    console.log('   node scripts/generate-all-templates.js generate');
    console.log('');
    console.log('2. 分步操作：');
    console.log('   # 创建模板');
    console.log('   node scripts/multi-question-templates.js create-templates');
    console.log('   # 查看问卷列表');
    console.log('   node scripts/multi-question-templates.js list-questions');
    console.log('   # 生成答案数据');
    console.log('   node scripts/multi-question-templates.js generate-answers [questionId] [count]');
    console.log('');
    console.log('3. 清理数据：');
    console.log('   node scripts/generate-all-templates.js clear');
    console.log('');
    console.log('4. 原有脚本：');
    console.log('   node scripts/bulk-insert-data.js insert 1000');
    console.log('   node scripts/generate-test-data.js 100');
}

// 简单的用户交互函数
function askQuestion(question) {
    return new Promise((resolve) => {
        const readline = require('readline');
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });

        rl.question(question, (answer) => {
            rl.close();
            resolve(answer.toLowerCase() === 'y' || answer.toLowerCase() === 'yes');
        });
    });
}

// 显示帮助信息
function showHelp() {
    console.log('🎯 问卷系统测试数据生成工具');
    console.log('='.repeat(60));
    console.log('');
    console.log('📋 包含的功能：');
    console.log('• 4种预设问卷模板（员工满意度、产品体验、客服反馈、市场调研）');
    console.log('• 一键生成所有模板和测试数据');
    console.log('• 分步创建和自定义数据生成');
    console.log('• 数据清理和管理功能');
    console.log('');
    console.log('🚀 快速开始：');
    console.log('node scripts/example-usage.js');
    console.log('');
    console.log('📖 详细文档：');
    console.log('查看 scripts/README.md 获取完整使用说明');
}

// 主函数
async function main() {
    const command = process.argv[2];

    switch (command) {
        case 'help':
            showHelp();
            break;

        case 'run':
            await runExample();
            break;

        default:
            console.log('🎯 问卷系统测试数据生成示例');
            console.log('='.repeat(60));
            console.log('');
            console.log('使用方法:');
            console.log('  node scripts/example-usage.js run   - 运行交互式示例');
            console.log('  node scripts/example-usage.js help  - 显示帮助信息');
            console.log('');
            console.log('💡 建议先运行 "run" 命令体验功能');
    }
}

// 运行脚本
if (require.main === module) {
    main();
}

module.exports = { runExample, showHelp };