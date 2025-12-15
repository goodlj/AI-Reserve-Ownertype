import request from '@/utils/request'

/**
 * 分页查询配送报表
 */
export function listDeliveryReport(query) {
    return request({
      url: '/system/report/delivery/list',
      method: 'get',
      params: query
    })
  }
  
  /**
   * 导出配送报表
   */
  export function exportDeliveryReport(query) {
    return request({
      url: '/system/report/delivery/export',
      method: 'get',
      params: query,
      responseType: 'blob',// 导出文件需指定响应类型
    })
  }