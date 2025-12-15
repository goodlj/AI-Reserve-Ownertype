import request from '@/utils/request'

/**
 * 分页查询配送明细报表
 */
export function listDeliveryDetailReport(query) {
    return request({
      url: '/system/report/deliveryDetail/list',
      method: 'get',
      params: query
    })
  }
  
  /**
   * 导出配送明细报表
   */
  export function exportDeliveryDetailReport(query) {
    return request({
      url: '/system/report/deliveryDetail/export',
      method: 'get',
      params: query,
      responseType: 'blob' // 导出文件必须指定响应类型
    })
  }
