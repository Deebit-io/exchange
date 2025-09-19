import axios from 'axios'

// 获取tok报价
export const getTokPrice = () => {
	return axios.get(`https://swap.tokchain.org/api/Swap/Tokens`).then((res) => {
		return res.data
	})
}
