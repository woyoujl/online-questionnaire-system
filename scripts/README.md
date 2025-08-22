# 测试数据生成脚本

这个目录包含了用于生成大量测试数据的脚本，支持多种问卷模板。

## 文件说明

### 1. `generate-all-templates.js` (推荐)
一键生成所有问卷模板和测试数据的脚本，最方便使用。

### 2. `multi-question-templates.js`
包含多种问卷模板的数据生成脚本，支持自定义模板。

### 3. `bulk-insert-data.js`
直接操作数据库的批量插入脚本，速度更快。

### 4. `generate-test-data.js`
通过API接口提交数据的脚本，速度较慢但更真实。

## 问卷模板

### 包含的模板类型

1. **员工满意度调查问卷** (150条数据)
   - 工作岗位满意度评价
   - 薪资福利评价
   - 公司关注点多选
   - 建议和意见

2. **产品用户体验调查** (200条数据)
   - 产品使用频率
   - 整体满意度评价
   - 喜欢的功能多选
   - 年龄段信息
   - 功能建议

3. **客户服务反馈调查** (120条数据)
   - 客服态度评价
   - 问题解决情况
   - 联系渠道多选
   - 联系方式
   - 服务建议

4. **市场调研问卷** (180条数据)
   - 性别统计
   - 月收入范围
   - 购物平台偏好多选
   - 商品关注点多选
   - 年龄信息
   - 市场建议

## 快速开始

### 前置条件
1. 确保MongoDB服务正在运行
2. 确保数据库连接字符串正确
3. 安装依赖：`npm install mongoose`

### 一键生成所有数据 (推荐)

```bash
# 生成所有问卷模板和测试数据
node scripts/generate-all-templates.js generate

# 清理所有模板数据
node scripts/generate-all-templates.js clear

# 恢复用户数据
node scripts/restore-users.js
```

### 分步操作

```bash
# 1. 创建问卷模板
node scripts/multi-question-templates.js create-templates

# 2. 查看创建的问卷列表
node scripts/multi-question-templates.js list-questions

# 3. 为指定问卷生成答案数据
node scripts/multi-question-templates.js generate-answers [questionId] [count]
```

### 原有脚本使用

```bash
# 使用bulk-insert-data.js (针对特定问卷)
node scripts/bulk-insert-data.js insert 1000

# 使用generate-test-data.js (通过API)
node scripts/generate-test-data.js 100
```

## 数据说明

### 生成的数据特点

- **真实性**：模拟真实用户的回答模式
- **多样性**：包含单选、多选、输入框、文本域等多种题型
- **随机性**：答案分布合理，避免数据过于集中
- **完整性**：覆盖所有问卷组件，无遗漏

### 数据分布

- **单选题目**：随机选择一个选项
- **多选题目**：随机选择1-3个选项
- **输入框**：根据题目类型提供相应的模拟数据
- **文本域**：提供多样化的建议和意见文本

## 使用场景

### 1. 功能测试
- 验证问卷创建功能
- 测试答案提交功能
- 检查统计显示功能

### 2. 性能测试
- 大量数据的加载性能
- 统计计算的响应速度
- 图表渲染的效率

### 3. 用户体验测试
- 不同数据量下的界面表现
- 统计图表的可读性
- 数据展示的完整性

### 4. 数据恢复
- 恢复被删除的用户数据
- 重新生成问卷模板
- 重建测试数据环境

## 注意事项

1. **数据库连接**：确保MongoDB连接字符串正确
2. **问卷ID**：使用脚本生成的问卷ID进行后续操作
3. **数据清理**：可以使用清理命令删除测试数据
4. **性能考虑**：大量数据生成时会自动分批处理

## 自定义模板

你可以通过修改 `multi-question-templates.js` 中的 `questionTemplates` 对象来：

1. **添加新模板**：定义新的问卷结构
2. **修改现有模板**：调整问题内容或选项
3. **自定义数据生成**：修改 `generateAnswerForTemplate` 函数

## 性能建议

- **小量测试**：使用 `generate-all-templates.js` 生成少量数据
- **大量测试**：使用 `bulk-insert-data.js` 分批生成
- **真实场景**：使用 `generate-test-data.js` 通过API提交
- **清理数据**：定期清理测试数据，保持数据库整洁

## 故障排除

### 常见问题

1. **连接失败**：检查MongoDB服务是否启动
2. **权限错误**：确认数据库连接权限
3. **数据格式错误**：检查问卷模板定义是否正确
4. **内存不足**：减少批量处理的数据量

### 调试技巧

- 使用 `list-questions` 命令查看问卷列表
- 检查控制台输出的错误信息
- 验证问卷ID是否正确
- 确认数据库中的数据是否正确插入
