export function exportToMarkdown(reportData: {
  reportName: string;
  version: number;
  owner: string;
  checkItems: any[];
  filterConditions: any[];
  versionNotes: any[];
  businessConfirms: any[];
  blockReasons: any[];
  readiness: any;
}): string {
  const lines: string[] = [];
  
  lines.push(`# ${reportData.reportName} 发布说明`);
  lines.push('');
  lines.push(`**版本**: v${reportData.version}`);
  lines.push(`**负责人**: ${reportData.owner}`);
  lines.push(`**生成时间**: ${new Date().toLocaleString('zh-CN')}`);
  lines.push('');
  
  lines.push('## 发布准备度');
  lines.push('');
  lines.push(`- **准备度评分**: ${reportData.readiness.score}分`);
  lines.push(`- **状态**: ${reportData.readiness.status}`);
  lines.push(`- **核对完成率**: ${reportData.readiness.checkCompletionRate}%`);
  lines.push(`- **确认完成率**: ${reportData.readiness.confirmCompletionRate}%`);
  lines.push(`- **阻断项数量**: ${reportData.readiness.blockCount}`);
  lines.push('');

  if (reportData.readiness.reasons.length > 0) {
    lines.push('### 待处理问题');
    lines.push('');
    reportData.readiness.reasons.forEach(reason => {
      lines.push(`- ${reason}`);
    });
    lines.push('');
  }

  lines.push('## 核对项');
  lines.push('');
  if (reportData.checkItems.length > 0) {
    reportData.checkItems.forEach(item => {
      lines.push(`### ${item.title}`);
      lines.push(`- **类型**: ${item.type}`);
      lines.push(`- **状态**: ${item.status}`);
      lines.push(`- **核心**: ${item.isCore ? '是' : '否'}`);
      if (item.checkedBy) {
        lines.push(`- **核对人**: ${item.checkedBy}`);
        lines.push(`- **核对时间**: ${item.checkedTime}`);
      }
      if (item.remark) {
        lines.push(`- **备注**: ${item.remark}`);
      }
      lines.push('');
    });
  } else {
    lines.push('无');
    lines.push('');
  }

  lines.push('## 过滤条件');
  lines.push('');
  if (reportData.filterConditions.length > 0) {
    reportData.filterConditions.forEach(fc => {
      lines.push(`- **${fc.fieldName}** (${fc.fieldType}): ${fc.isRequired ? '必填' : '可选'}`);
      if (fc.hasChange) {
        lines.push(`  - **已变更**: ${fc.changeReason} (${fc.changedTime})`);
      }
    });
    lines.push('');
  } else {
    lines.push('无');
    lines.push('');
  }

  lines.push('## 历史版本');
  lines.push('');
  if (reportData.versionNotes.length > 0) {
    reportData.versionNotes.forEach(vn => {
      lines.push(`### v${vn.version} (${vn.releaseTime})`);
      lines.push(`- **变更摘要**: ${vn.changeSummary}`);
      lines.push(`- **影响评估**: ${vn.impactAssessment}`);
      if (vn.needAttention) {
        lines.push(`- **需关注**: ${vn.attentionReason}`);
      }
      lines.push('');
    });
  } else {
    lines.push('无');
    lines.push('');
  }

  lines.push('## 业务确认');
  lines.push('');
  if (reportData.businessConfirms.length > 0) {
    reportData.businessConfirms.forEach(bc => {
      lines.push(`- **${bc.confirmType}** - ${bc.businessParty}: ${bc.confirmStatus}`);
      if (bc.confirmTime) {
        lines.push(`  - 确认人: ${bc.contactName}`);
        lines.push(`  - 确认时间: ${bc.confirmTime}`);
      }
      if (bc.confirmRemark) {
        lines.push(`  - 备注: ${bc.confirmRemark}`);
      }
    });
    lines.push('');
  } else {
    lines.push('无');
    lines.push('');
  }

  if (reportData.blockReasons.length > 0) {
    lines.push('## 阻断原因');
    lines.push('');
    reportData.blockReasons.forEach(br => {
      lines.push(`### ${br.title}`);
      lines.push(`- **类型**: ${br.type}`);
      lines.push(`- **严重程度**: ${br.severity}`);
      lines.push(`- **状态**: ${br.status}`);
      lines.push(`- **描述**: ${br.description}`);
      lines.push(`- **创建时间**: ${br.createdTime}`);
      if (br.resolution) {
        lines.push(`- **解决方案**: ${br.resolution}`);
      }
      lines.push('');
    });
  }

  return lines.join('\n');
}
