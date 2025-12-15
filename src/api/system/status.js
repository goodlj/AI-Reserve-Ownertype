import request from "@/utils/request"

// 房间信息
export function getroomStatus(query) {
    return request({
        url: '/system/room/roomStatus',
        method: 'get',
        params: query
    })
}
// 床位信息
export function getbedStatus(query) {
    return request({
        url: '/system/room/bedStatus',
        method: 'get',
        params: query
    })
}
