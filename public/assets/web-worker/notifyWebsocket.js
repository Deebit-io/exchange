/* eslint-disable */
// WebSocket
// eslint-disable-next-line no-undef
importScripts('./marketData.js')
// eslint-disable-next-line no-undef
importScripts('./utils/pako.min.js')
// eslint-disable-next-line no-undef
importScripts('./utils/common-method.js')
// eslint-disable-next-line no-undef
importScripts('./depthData.js')
// eslint-disable-next-line no-undef
importScripts('./echartsData.js')
// eslint-disable-next-line no-undef
importScripts('./tradeData.js')

const sendMessage = function (type, subType, data) {
  self.postMessage({
    type,
    data: {
      type: subType,
      WsData: data
    }
  })
}
let webSocketUrl = null
let lan = null
let rate = null
let symbolAll = null
let symbolListArr = null
let depthValue = null
let MywebSocket = null
// 当前选中的币对
let currentSymbol = null
// 24小时行情的数据队列
let marketData = {
  renew: []
}
// 24小时行情 用来判断是否是第一次的数据
let marketDataKey = []
// 货币汇率单位
const rateData = null
// 24小时行情 队列延迟 时间
const marketTime = {
  socketTime: 0, // 存储上一条数据的时间
  contrastTime: 500, // 对比时间
  outTime: 500, // 延迟推送时间
  timeOut: null // timeOut
}
// 实时成交数据队列
let tradeData = null
// 实时成交 队列延迟 时间
const tradeTime = {
  socketTime: 0, // 存储上一条数据的时间
  contrastTime: 50, // 对比时间
  outTime: 50, // 延迟推送时间
  timeOut: null // timeOut
}
// 盘口 深度的 级别
let curreentDepth = null
// 盘口 深度 队列
const tickData = {
  asks: '',
  buys: ''
}
const depthTime = {
  socketTime: 0, // 存储上一条数据的时间
  contrastTime: 45, // 对比时间
  outTime: 50, // 延迟推送时间
  timeOut: null // timeOut
}
// ECharts 深度 队列
const echartsData = {}
const echartsTime = {
  socketTime: 0, // 存储上一条数据的时间
  contrastTime: 50, // 对比时间
  outTime: 50, // 延迟推送时间
  timeOut: null // timeOut
}
let isHistoryMore = false // 存放 是否加载过历史数据
const marketReviewSend = function () {
  if (MywebSocket) {
    MywebSocket.send(
      JSON.stringify({
        event: 'req',
        params: {
          channel: 'review'
        }
      })
    )
  }
}
const marketReviewCoSend = function () {
  if (MywebSocket) {
    let arr = []
    const args = []
    // USD:币本位合约
    // USDT:合约
    arr = symbolAll.filter((item) => item.quote_coin === 'USD' || 'USDT')
    symbolAll = [...arr]
    // 合约ID  instrument_id
    arr.forEach((ele) => {
      args.push(`Ticker:${ele.instrument_id}`)
    })
    MywebSocket.send(
      JSON.stringify({
        action: 'subscribe',
        args
      })
    )
  }
}
const markteWsSend = function (type, symbolCurrent, symbolList) {
  if (symbolList && MywebSocket) {
    const symbolKeys = Object.keys(symbolList)
    symbolKeys.forEach((item) => {
      if (symbolList[item].symbol) {
        const symbol = symbolList[item] && symbolList[item]?.symbol?.toLowerCase()
        let u = 1
        if (type === 'unsub' && item === symbolCurrent) {
          u = 0
        } else {
          u = 1
        }
        if (MywebSocket && u) {
          MywebSocket.send(
            JSON.stringify({
              event: type,
              params: {
                channel: `market_${symbol}_ticker`,
                cb_id: symbol
              }
            })
          )
        }
      }
    })
  }
}
// 行情批量请求
const marketBatchWsSend = function (type, symbolData) {
  const batch = []
  Object.entries(symbolData).forEach(([key, value]) => {
    const itemValue = value || {}
    if (itemValue.symbol) {
      const channel = `market_${itemValue.symbol}_ticker`
      batch.push(channel)
    }
  })
  const batchParams = batch.join(',')
  if (symbolData && MywebSocket) {
    if (MywebSocket && type) {
      MywebSocket.send(
        JSON.stringify({
          event: type,
          params: {
            channel: batchParams,
            cb_id: 1
          }
        })
      )
    }
  }
}
// 消息中心站内信实时推送
const notifyAndActivity = function (type, data={}) {
  if (MywebSocket && type) {
    MywebSocket.send(
      JSON.stringify({
        event: type,
        params: {},
        token: data.token,
        lang: data.lang
      })
    )
  }
}
// 实时成交 WS 请求
const tradeWsSend = function (type, symbolCurrent) {
  if (MywebSocket && symbolCurrent) {
    const symbolArr = symbolCurrent.toLowerCase().split('/')
    const symbol = symbolArr[1] ? symbolArr[0] + symbolArr[1] : symbolArr[0]
    const num = 100
    MywebSocket.send(
      JSON.stringify({
        event: type,
        params: {
          channel: `market_${symbol}_trade_ticker`,
          cb_id: symbol,
          top: num
        }
      })
    )
  }
}
// 盘口深度 WS 请求
const depthWsSend = function (type, symbolCurrent, depth) {
  if (MywebSocket && symbolCurrent) {
    const symbolArr = symbolCurrent?.toLowerCase().split('/')
    const symbol = symbolArr[1] ? symbolArr[0] + symbolArr[1] : symbolArr[0]
    MywebSocket.send(
      JSON.stringify({
        event: type,
        params: {
          channel: `market_${symbol}_depth_step${depth}`,
          cb_id: symbol
        }
      })
    )
  }
}
// tradingView 数据
const klineWsSend = function (parameters) {
  const { type } = parameters
  const { symbol } = parameters
  const { lastTimeS } = parameters
  const { lTime } = parameters
  const { number } = parameters
  const {sendType}  = parameters
  const params = {
    channel: `market_${symbol}_kline_${lastTimeS}`,
    cb_id: symbol
  }
  if (lTime) {
    params.endIdx = lTime
    params.pageSize = number
  }
  if (lTime && sendType === 'req') {
    isHistoryMore = true
  }
  if(sendType === 'sub') {
    isHistoryMore = false
  }
  if (MywebSocket.readyState === 1) {
    MywebSocket.send(
      JSON.stringify({
        event: type,
        params
      })
    )
  }
}

let timeoutTop = null
let lockReconnectTop = false
let lockDestroyTop = false

clearTimeout(timeoutTop)
// 心跳检测
const heartCheckTop = function () {
  const timeout = 15000
  if (MywebSocket.readyState !== 3) {
    clearTimeout(timeoutTop)
    if (!lockReconnectTop && !lockDestroyTop) {
      timeoutTop = setTimeout(() => {
        console.log('未检测到心跳体征')
        MywebSocket.send('1111')
        MywebSocket.close()
      }, timeout)
    }
  }
}
// 重连WS
const reconnectTop = function (type) {
  if (!lockReconnectTop && !lockDestroyTop) {
    lockReconnectTop = true
    isHistoryMore=false
    setTimeout(() => {
      console.log('开始执行WS重连操作1')
      creatWebSocket(type)
    }, 3000)
  }
}

const creatWebSocket = function () {
  console.log('开始链接WS')
  if (webSocketUrl) {
    MywebSocket = new WebSocket(webSocketUrl)
    isHistoryMore = false
    MywebSocket.binaryType = 'arraybuffer'
    webSocketEvent()
    lockReconnectTop = false
  }
}

let ii = 0

const webSocketEvent = function () {
  // WS 链接成功
  MywebSocket.onopen = function () {
    sendMessage('WEBSOCKET_ON_OPEN', MywebSocket.readyState)
    console.log('WS链接成功')
    // 开始 心跳检测
    heartCheckTop()
  }
  MywebSocket.onclose = function (data) {
    reconnectTop()
    sendMessage('WEBSOCKET_ON_OPEN', false)
    // console.log('WS已关闭');
  }

  const afterData = []

  MywebSocket.onmessage = function (event) {
    console.log('接收到的数据', JSON.parse(event.data))
    try {
      const data = JSON.parse(event.data)
      if (data.event === 'ex_user_message_type_obtain') {
        sendMessage('WEBSOCKET_DATA', 'MESSAGE_TYPE_OBTAIN', data.data?.records || [])
      }
    } catch (error) {
      console.log(error)
    }
    if (!currentSymbol) {
      return false
    }
    // 如果是USDT合约请求或者币本位请求
    if (currentSymbol === 'USD' || currentSymbol === 'USDT') {
      const data = JSON.parse(event.data)
      // 重置心跳检测
      heartCheckTop()
      if (data.pong) {
        MywebSocket.send(JSON.stringify({ action: 'ping' }))
      } else {
        // 4是kline数据；1，2是tiker数据；
        if (data.action !== 4) {
          if (data.action === 1) {
            const obj = data.data
            afterData.push(obj)
          }
          if (data.action === 2) {
            afterData.forEach((item) => {
              if (item.instrument_id === data.data.instrument_id) {
                const obj = Object.keys(data.data)
                obj.forEach((ele) => {
                  item[ele] = data.data[ele]
                })
              }
            })
          }
          sendMessage(
            'WEBSOCKET_DATA',
            'MARKET_DATA',
            setMarketDataCo(symbolAll, afterData, rate, lan)
          )
        } else {
          data.isHistoryMore = isHistoryMore
          sendMessage('WEBSOCKET_DATA', 'KLINE_DATA_REQ', data)
        }
      }
    } else {
      const symbolArr = currentSymbol.toLowerCase().split('/')
      const symbol = symbolArr[1] ? symbolArr[0] + symbolArr[1] : symbolArr[0]
      const ua = new Uint8Array(event.data)
      const data = JSON.parse(pako.inflate(ua, { to: 'string' }))
      // console.log(data,'data=======获得到参数')
      let dtype
      let symbolType
      // 重置心跳检测
      heartCheckTop()
      if (data.ping) {
        // console.log('data.ping', data.ping);
        MywebSocket.send(JSON.stringify({ pong: data.ping }))
      } else {
        if (data.channel) {
          if (symbolListArr.tradeType && symbolListArr.tradeType === 'contract') {
            dtype = data.channel.split('_')[3]
            symbolType = `${data.channel.split('_')[1]}_${data.channel.split('_')[2]}`
          } else {
            dtype = data.channel.split('_')[2]
            symbolType = data.channel.split('_')[1]
          }
        }
        // 24小时行情 -- 全部历史数据
        if (data.channel === 'review') {
          marketData = data.data
          marketData.renew = []
          marketDataKey = 'review'
          const syAc = currentSymbol.split('/')
          const sycurrentSymbol = `${syAc[0].toLowerCase()}${syAc[1].toLowerCase()}`
          if (marketData[sycurrentSymbol]) {
            setEchartsData(marketData[sycurrentSymbol].close, 'current', symbolAll[currentSymbol])
          }
          // console.log('24小时行情全部历史数据', data);
          sendMessage(
            'WEBSOCKET_DATA',
            'MARKET_DATA',
            setMarketData(symbolAll, marketData, rate, lan)
          )
        }
        // 24小时行情 -- 实时数据
        if (data.tick && dtype === 'ticker') {
          // console.log('24小时行情', data);
          if (marketData.renew.indexOf(symbolType) === -1) {
            marketData.renew.push(symbolType)
          }
          let isFirstMarketData = true
          if (marketDataKey.indexOf(symbolType) === -1 && marketDataKey !== 'review') {
            // 用来判断是否是第一次的数据
            marketDataKey.push(symbolType)
          } else {
            isFirstMarketData = false
          }
          marketData[symbolType] = data.tick
          // 判断是否距离上次收到数据的时间
          if (data.ts - marketTime.socketTime >= marketTime.contrastTime || isFirstMarketData) {
            clearTimeout(marketTime.timeOut)
            marketTime.socketTime = data.ts
            sendMessage(
              'WEBSOCKET_DATA',
              'MARKET_DATA',
              setMarketData(symbolAll, marketData, rate, lan)
            )
            marketData.renew = []
          } else {
            clearTimeout(marketTime.timeOut)
            marketTime.timeOut = null
            marketTime.timeOut = setTimeout(() => {
              sendMessage(
                'WEBSOCKET_DATA',
                'MARKET_DATA',
                setMarketData(symbolAll, marketData, rate, lan)
              )
              marketData.renew = []
            }, marketTime.outTime)
          }
        }
        // K线图数据
        if (data.channel && data.channel.indexOf('_kline_') > -1) {
          if (data.event_rep && data.event_rep === 'req') {
            data.isHistoryMore = isHistoryMore
            sendMessage('WEBSOCKET_DATA', 'KLINE_DATA_REQ', data)
          } else {
            sendMessage('WEBSOCKET_DATA', 'KLINE_DATA_SUB', data)
          }
        }
        // 判断是否为当前货币对
        if (symbol === symbolType) {
          // 盘口 深度 数据
          if (data.tick && data.channel.indexOf('depth_step') !== -1) {
            ii += 1
            // console.log('深度数据2', data);
            const depthClasses = `depth_step${curreentDepth}`
            const channelArr = data.channel.split('_')
            const step = channelArr[channelArr.length - 1]
            if (data.channel.indexOf(depthClasses) !== -1 || step === 'step0') {
              // 增量数据
              if (data.tick.side) {
                const { tick } = data
                let diff = 1
                // 如果新的小于旧的
                if (
                  tickData[symbolType] &&
                  tickData[symbolType][tick.side][tick.price] &&
                  tickData[symbolType][tick.side][tick.price][1] > tick.volume
                ) {
                  diff = 2
                }
                tickData[symbolType][tick.side][tick.price] = [tick.price, tick.volume, diff]

                if (!tickData[symbolType].newData) {
                  tickData[symbolType].newData = [tick.price]
                } else if (tickData[symbolType].newData.indexOf(tick.price) < 0) {
                  tickData[symbolType].newData.push(tick.price)
                }
                if (data.ts - depthTime.socketTime >= depthTime.contrastTime) {
                  depthTime.socketTime = data.ts
                  clearTimeout(depthTime.timeOut)
                  depthTime.timeOut = null
                  if (data.channel.indexOf(depthClasses) !== -1) {
                    sendMessage(
                      'WEBSOCKET_DATA',
                      'DEPTH_DATA',
                      setDepthData(
                        symbolAll[currentSymbol],
                        tickData[symbolType],
                        rate,
                        depthValue,
                        lan
                      )
                    )
                  }

                  if (step === 'step0') {
                    sendMessage(
                      'WEBSOCKET_DATA',
                      'ECHARTS_DATA',
                      setEchartsData(tickData[symbolType], false, symbolAll[currentSymbol])
                    )
                  }
                  tickData[symbolType].newData = []
                } else {
                  clearTimeout(depthTime.timeOut)
                  depthTime.timeOut = null
                  depthTime.timeOut = setTimeout(() => {
                    if (data.channel.indexOf(depthClasses) !== -1) {
                      sendMessage(
                        'WEBSOCKET_DATA',
                        'DEPTH_DATA',
                        setDepthData(
                          symbolAll[currentSymbol],
                          tickData[symbolType],
                          rate,
                          depthValue,
                          lan
                        )
                      )
                    }
                    if (step === 'step0') {
                      sendMessage(
                        'WEBSOCKET_DATA',
                        'ECHARTS_DATA',
                        setEchartsData(tickData[symbolType], false, symbolAll[currentSymbol])
                      )
                    }
                    tickData[symbolType].newData = []
                  }, depthTime.outTime)
                }
              } else {
                // 全量数据
                // console.log('全');
                if (data.tick.asks === null) data.tick.asks = []
                if (data.tick.buys === null) data.tick.buys = []
                tickData[symbolType] = {
                  asks: {},
                  buys: {}
                }
                data.tick.asks.forEach((item) => {
                  tickData[symbolType].asks[item[0]] = item
                })
                data.tick.buys.forEach((item) => {
                  tickData[symbolType].buys[item[0]] = item
                })
                if (data.channel.indexOf(depthClasses) !== -1) {
                  sendMessage(
                    'WEBSOCKET_DATA',
                    'DEPTH_DATA',
                    setDepthData(
                      symbolAll[currentSymbol],
                      tickData[symbolType],
                      rate,
                      depthValue,
                      lan
                    )
                  )
                }
                if (step === 'step0') {
                  sendMessage(
                    'WEBSOCKET_DATA',
                    'ECHARTS_DATA',
                    setEchartsData(tickData[symbolType], false, symbolAll[currentSymbol])
                  )
                }
              }
            }
          }
          // 实时成交 数据
          if (dtype === 'trade') {
            // console.log('实时成交', data);
            //  最新成交历史数据
            if (data.event_rep === 'req') {
              setEchartsData(data.data[0], 'current', symbolAll[currentSymbol])
              const tradeDataRep = setTradeData(symbolAll[currentSymbol], data.data, rate, lan)
              tradeData = tradeDataRep.tradeData
              sendMessage('WEBSOCKET_DATA', 'TRADE_DATA', tradeDataRep)
            }
            // 最新成交 实时数据
            if (data.tick) {
              tradeData.forEach((item) => {
                item.change = 0
              })
              // data.tick.data.forEach((item) => {
              //   item.change = 1
              //   tradeData.unshift(item)
              // })
              tradeData.unshift(data.tick)
              if (marketData.renew.indexOf('symbolType') === -1) {
                marketData.renew.push('symbolType')
              }
              // 判断距离上次收到数据的时间 是否大于阈值
              if (data.ts - tradeTime.socketTime >= tradeTime.contrastTime) {
                clearTimeout(tradeTime.timeOut)
                tradeTime.socketTime = data.ts
                if(marketData[symbolType]){
                  marketData[symbolType].close = tradeData[0] ? tradeData[0].price : ''
                }
                marketData.renew = [symbolType]
                setEchartsData(tradeData[0], 'current', symbolAll[currentSymbol])
                // sendMessage(
                //   'WEBSOCKET_DATA',
                //   'MARKET_DATA',
                //   setMarketData(symbolAll, marketData, rate, lan)
                // )
                sendMessage(
                  'WEBSOCKET_DATA',
                  'TRADE_DATA',
                  setTradeData(symbolAll[currentSymbol], tradeData, rate, lan)
                )
              } else {
                clearTimeout(tradeTime.timeOut)
                tradeTime.timeOut = null
                tradeTime.timeOut = setTimeout(() => {
                  marketData[symbolType].close = tradeData[0] ? tradeData[0].price : ''
                  setEchartsData(tradeData[0], 'current', symbolAll[currentSymbol])
                  // sendMessage(
                  //   'WEBSOCKET_DATA',
                  //   'MARKET_DATA',
                  //   setMarketData(symbolAll, marketData, rate, lan)
                  // )
                  sendMessage(
                    'WEBSOCKET_DATA',
                    'TRADE_DATA',
                    setTradeData(symbolAll[currentSymbol], tradeData, rate, lan)
                  )
                }, tradeTime.outTime)
              }
            }
          }
        }
      }
    }
  }
}
// 关闭WS
const closeWebSocket = function () {
  // 设置 禁止在重连
  lockDestroyTop = true
  isHistoryMore = false
  clearTimeout(timeoutTop)
  MywebSocket.close()
}
// 监听 发送send
const webSocketSend = function (parameters) {
  // console.log(parameters, 'parameters=======')
  // 存储当前货币对
  const { type, data } = parameters
  const { sendType } = parameters
  const { symbolData } = parameters
  const { symbolList } = parameters
  depthValue = parameters.depthValue
  currentSymbol = symbolData
  // 24小时行情 历史全部数据
  if (type === 'CoReview') {
    marketReviewCoSend()
  }

  // 24小时行情 历史全部数据
  if (type === 'Review') {
    marketReviewSend()
  }

  // 24小时行情 实时数据
  if (type === 'Market' && symbolData && symbolList) {
    markteWsSend(sendType, symbolData, symbolList)
    symbolListArr = symbolList
  }
  // 24小时行情 批量请求
  if (type === 'sub_batch' && symbolList) {
    marketBatchWsSend(sendType, symbolList)
    symbolListArr = symbolList
  }
  // 实时公告，活动
  if (type === 'ex_user_message_type_obtain') {
    notifyAndActivity(type, data)
  }
  // 实时成交数据 Send
  if (type === 'Trade' && symbolData) {
    tradeWsSend(sendType, symbolData)
  }

  // 盘口数据 Send
  if (type === 'Depth' && symbolData) {
    curreentDepth = symbolList
    depthWsSend(sendType, symbolData, curreentDepth)
  }
}

self.addEventListener('message', (event) => {
  const { data } = event
  // 监听 创建 WS
  if (data.type === 'CREAT_WEBSOCKET') {
    if (!MywebSocket) {
      webSocketUrl = data.data.wsUrl
      lan = data.data.lan
      rate = data.data.rate
      symbolAll = data.data.symbolAll
      creatWebSocket(data.data.wsUrl)
    } else {
      sendMessage('WEBSOCKET_ON_OPEN', MywebSocket.readyState)
    }
  }
  // 监听 创建 CoWS
  if (data.type === 'CREAT_CO_WEBSOCKET') {
    if (!MywebSocket) {
      webSocketUrl = data.data.wsUrl
      lan = data.data.lan
      rate = data.data.rate
      symbolAll = data.data.symbolAll
      creatWebSocket(data.data.wsUrl)
    } else {
      sendMessage('WEBSOCKET_ON_OPEN', MywebSocket.readyState)
    }
  }
  // 发送CO kline send
  if (data.type === 'WEBSOCKET_KLINE_CO_SEND') {
    if (MywebSocket.readyState === 1) {
      const args = data.data.args
      MywebSocket.send(
        JSON.stringify({
          action: 'subscribe',
          args
        })
      )
    }
  }
  if (data.type === 'CLOSE_WEBSOCKET') {
    closeWebSocket(data.data)
  }
  // 发送 send
  if (data.type === 'WEBSOCKET_SEND') {
    if (MywebSocket.readyState === 1) {
      webSocketSend(data.data)
    }
  }
  // 发送 Cosend
  if (data.type === 'WEBSOCKET_CO_SEND') {
    if (MywebSocket.readyState === 1) {
      webSocketSend(data.data)
    }
  }
  // 发送 kline send
  if (data.type === 'WEBSOCKET_KLINE_SEND') {
    // symbolCurrent = data.symbolCurrent
    klineWsSend(data.data)
  }
  // 实时成交的队列 替换成处理过的
  if (data.type === 'TRADE_QUEUE_DATA') {
    tradeData = data.data
    false
  }
})
