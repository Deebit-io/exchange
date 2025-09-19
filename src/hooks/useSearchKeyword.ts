import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useSearchStore } from '@/store/modules/public-search/search'
import { useMarketStore } from '@/store/modules/market'
import { LocalLanguageEnum } from '@/enums/user-enum'
/**
 * 全局搜索
 */
export function useSearchKeyword() {
	const { t } = useI18n()
	const searchStore = useSearchStore()
	const marketStore = useMarketStore()
	const headerList = computed(() => {
		return [
			{
				path: '/buy-coin/quick/buy',
				title: t(`buycoin.txt1`),
				zhTitle: '快捷买币',
				url: 'b2c-icon'
			},
			{
				path: '/buy-coin/optional',
				title: t(`home.text200`),
				zhTitle: 'C2C',
				url: 'c2c-icon'
			},
			{
				path: '/convert',
				title: t(`convert.text1`),
				zhTitle: '闪兑',
				url: 'convert-icon'
			},
			{
				title: t(`home.text3`),
				zhTitle: '现货',
				disableTitle: t('my.text410'),
				path: '/spot/BTC-USDT',
				url: 'spot-icon'
			},
			{
				path: '/market',
				url: 'overview-icon',
				title: t('market.text8'),
				zhTitle: '市场概览',
				des: t('other.text1')
			},
			{
				path: '/market?tab=tradeInfo',
				url: 'trade-data-icon',
				title: t('market.text9'),
				zhTitle: '交易数据',
				name: 'market-data'
			},
			// {
			// 	path: '/articles',
			// 	url: 'blog-icon',
			// 	title: t('other.text13'),
			// 	zhTitle: '博客'
			// },
			{
				path: '/copy-trade',
				title: t(`home.text9`),
				zhTitle: '跟单',
				url: 'copy-icon'
			},
			{
				path: '/trader-rank',
				title: t(`home.text11`),
				zhTitle: '排行榜',
				url: 'rank-icon'
			},
			{
				path: '/stFuture/:symbol',
				title: t(`home.text5`),
				zhTitle: '标准合约',
				url: 'rank-icon'
			},
			{
				path: '/stFuture/BTC-USDT',
				title: t(`home.text42`),
				zhTitle: '加密货币',
				url: 'B_0'
			},
			{
				path: '/stFuture/AAPL-USD',
				title: t(`home.text41`),
				zhTitle: '股票',
				url: 'B_1'
			},
			{
				path: '/stFuture/GOLD-USD',
				title: t(`home.text43`),
				zhTitle: '大宗',
				url: 'B_4'
			},
			{
				path: '/stFuture/AUDCAD-CAD',
				title: t(`home.text44`),
				zhTitle: '外汇',
				url: 'B_3'
			},
			{
				path: '/stFuture/QQQ-USD',
				title: t(`home.text45`),
				zhTitle: 'ETF',
				url: 'B_5'
			},
			{
				path: '/stFuture/NAS100-USD',
				title: t(`home.text46`),
				zhTitle: '指数',
				url: 'B_2'
			},
			{
				path: '/futures/:symbol',
				title: t(`home.text7`),
				zhTitle: 'U本位合约',
				url: 'rank-icon'
			},
			{
				path: 'community',
				title: t(`home.text13`),
				zhTitle: '社区',
				url: 'insights-icon'
			},
			{
				path: '/vip',
				title: t('other.text15'),
				zhTitle: 'VIP 等级费率',
				url: 'vip-icon'
			},
			{
				path: '/welfare-center',
				title: t(`welfareCenter.text62`),
				zhTitle: '福利中心',
				url: 'welfare-icon'
			},
			{
				path: '/my/rebate',
				title: t(`router.txt38`),
				zhTitle: '邀请返佣',
				icon: 'header/rebate',
				url: 'rebate-icon'
			},
			{
				path: '/apply-trader',
				title: t(`home.text120`),
				zhTitle: '交易者申请',
				url: 'apply-icon'
			},
			{
				path: '/help-center',
				title: t('home.text123'),
				zhTitle: '帮助中心',
				url: 'help-center-icon'
			},
			{
				path: '/proof-of-reserve',
				title: t('reserve.text16'),
				zhTitle: '储备金证明',
				url: 'proof-icon'
			},
			{
				path: '/about-us',
				title: t('home.text126'),
				zhTitle: '关于我们',
				url: 'about-us'
			}
		]
	})

	const matchSetKey = () => {
		const type = searchStore.searchConfig?.keywords?.type
		const value = searchStore.searchConfig?.keywords?.value
		const searchLink: any = {
			link_1: '/spot',
			link_2: '/sfutures',
			link_3: '/futures',
			link_4: '/trader-detail',
			link_5: '/community/topic-detail'
		}
		let transValue = value
		if (type === 2) {
			const symbol: any =
				marketStore.perpetualContractList.find((item) => item.subSymbol === value) || {}
			transValue = symbol.symbol || value
		} else if (type === 3) {
			const symbol =
				marketStore.perpetualContractList.find((item) => item.subSymbol === value) || {}
			transValue = symbol.symbol || value
		} else if (type === 5) {
			transValue = transValue.replace('#', '')
		}
		const link: any = searchLink[`link_${type}`]
		return {
			link: link,
			transValue: transValue
		}
	}
	const mathRoute = computed(() => {
		return function (title: any) {
			if (!title) return []
			const GR = localStorage.getItem('language')
			if (GR === LocalLanguageEnum.elGr) {
				return headerList.value.filter(
					(item) =>
						item.title?.toLocaleLowerCase() === title.toLocaleLowerCase() ||
						item.zhTitle?.toLocaleLowerCase() === title.toLocaleLowerCase()
				)
			}
			return headerList.value.filter(
				(item) => item.title?.toLocaleLowerCase() === title.toLocaleLowerCase()
			)
		}
	})
	/**
	 * @description 搜索tab
	 */
	const searchTabsMatch: any = {
		futures: 1, // 永续合约
		community: 2, // 社区
		traders: 3, // 交易员
		functions: 4, // 功能
		notices: 5, // 公告
		questions: 6, // 问题
		spot: 9 // 现货
	}
	const searchValue = computed(() => searchStore.searchValue)
	const getHighLightText = (text: string, type?: string) => {
		if (!searchValue.value) return text
		text = text || ''
		if (type === 'community') {
			text = text.replace(new RegExp(`(${searchValue.value})`, 'i'), (v) => {
				return `<span>${v}</span>`
				// 这么写会出现441号bug，暂时去掉
				// return `<span class="text-link-default">${v}</span>`
			})
			return text
		} else {
			text = text.replace(new RegExp(`(${searchValue.value})`, 'i'), (v) => {
				return `<span class="text-link-default">${v}</span>`
			})
			return text
		}
	}
	return {
		searchTabsMatch,
		mathRoute,
		matchSetKey,
		getHighLightText
	}
}
