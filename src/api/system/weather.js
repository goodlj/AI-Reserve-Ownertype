import request from '@/utils/request'
// 天气接口
export function weatherInfo(query) {
    return request({
      url: '/v3/weather/weatherInfo',
      method: 'get',
      params: query,
      baseURL:process.env.VUE_APP_BASE_API2
    })
  }