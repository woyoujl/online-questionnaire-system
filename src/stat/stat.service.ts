import { Injectable } from '@nestjs/common';
import { QuestionService } from 'src/question/question.service';
import { AnswerService } from 'src/answer/answer.service';

@Injectable()
export class StatService {
  private _getRadioOptText(value: any, props: any = {}): string {
    const { options = [] } = props;
    const length = options.length;

    for (let i = 0; i < length; i++) {
      const item = options[i];
      if (item.value === value) {
        return item.text;
      }
    }

    return '';
  }

  private _getCheckboxOptText(value: any, props: any = {}): string {
    const { list = [], options = [] } = props;
    const optList = list.length > 0 ? list : options; // 兼容两种字段名
    const length = optList.length;

    for (let i = 0; i < length; i++) {
      const item = optList[i];
      if (item.value === value) {
        return item.text;
      }
    }

    return '';
  }

  /**
   * 生成答案信息，格式如{componentFeId1:value1,componentFeId2:value2}
   * @param {Object} question question info
   * @param {Object} answerData answer data with answerList
   */
  private _genAnswersInfo(question: any, answerData: any = {}): any {
    const res: any = {};

    const { componentList = [] } = question;
    const { answerList = [] } = answerData;

    // 遍历组件列表，从答案数据中获取对应的值
    componentList.forEach((comp: any) => {
      const { fe_id, type, props = {} } = comp;
      
      // 从answerList中找到对应的答案
      const answerItem = answerList.find((a: any) => a.componentId === fe_id);
      const value = answerItem ? answerItem.value : '';

      if (type === 'questionRadio') {
        // 单选
        res[fe_id] = value ? this._getRadioOptText(value, props) : '';
      } else if (type === 'questionCheckbox') {
        // 多选 - 处理逗号分隔的字符串
        if (value) {
          const values = value.split(',').map(v => v.trim());
          const textValues = values.map(v => this._getCheckboxOptText(v, props)).filter(text => text);
          res[fe_id] = textValues.join(', ');
        } else {
          res[fe_id] = '';
        }
      } else {
        // 其他
        res[fe_id] = value || '';
      }
    });

    return res;
  }

  constructor(
    private readonly questionService: QuestionService,
    private readonly answerService: AnswerService,
  ) { }

  // 获取单个问卷的案例列表（分页）和数量
  async getQuestionStatListAndCount(
    questionId: string,
    opt: { page: number; pageSize: number },
  ) {
    const noData = { list: [], total: 0 };
    if (!questionId) return noData;

    const q = await this.questionService.findOne(questionId);
    if (q == null) return noData;

    const total = await this.answerService.count(questionId);
    if (total == 0) return noData;

    const answers = await this.answerService.findAll(questionId, opt);

    const list = answers.map((a) => {
      const answerInfo = this._genAnswersInfo(q, a);
      return {
        _id: a._id,
        ...answerInfo,
      };
    });

    return {
      list,
      total,
    };
  }

  //   获取单个组件的统计数据
  async getComponentStat(questionId: string, componentFeId: string) {
    if (!questionId || !componentFeId) return [];

    // 获取问卷
    const q = await this.questionService.findOne(questionId); //问卷
    if (q == null) return [];

    // 获取组件
    const { componentList = [] } = q;
    const comp = componentList.filter((c) => c.fe_id === componentFeId)[0];
    if (comp == null) return [];

    const { type, props } = comp;
    if (type !== 'questionRadio' && type !== 'questionCheckbox') {
      // 单组件的，只统计单选和多选。其他不统计
      return [];
    }

    // 获取答卷列表
    const total = await this.answerService.count(questionId);
    if (total === 0) return []; //答卷总数量
    const answers = await this.answerService.findAll(questionId, {
      page: 1,
      pageSize: total, //获取所有的，不分页
    });

    // 累加各个value数量
    const countInfo = {};
    answers.forEach((a) => {
      const { answerList = [] } = a;
      answerList.forEach((answerItem: any) => {
        const { componentId, value } = answerItem;
        if (componentId === componentFeId && value) {
          // 处理多选的情况，value可能是逗号分隔的字符串
          const values = typeof value === 'string' ? value.split(',').map(v => v.trim()) : [value];
          values.forEach((v) => {
            if (countInfo[v] == null) countInfo[v] = 0;
            countInfo[v]++; //累加
          });
        }
      });
    });

    // 整理数据
    const list: any = [];
    for (const val in countInfo) {
      // 根据 val 计算 text
      let text = '';
      if (type === 'questionRadio') {
        text = this._getRadioOptText(val, props);
      }
      if (type === 'questionCheckbox') {
        text = this._getCheckboxOptText(val, props);
      }
      if (text) { // 只有当找到对应的文本时才添加到结果中
        list.push({ name: text, count: countInfo[val] });
      }
    }

    return list;
  }
}
