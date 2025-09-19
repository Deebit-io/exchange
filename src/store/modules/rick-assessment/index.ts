import { defineStore } from 'pinia'
import { computed, reactive, ref } from 'vue'
import { useUserStore } from '@/store/modules/user'
import * as followApi from '@/api/follow'
import i18n from '@/i18n/index'
import { getItem, setItem } from '@/utils/storage.ts'
export enum RickInvestorType {
	Aggressive = 8,
	Moderate = 9,
	Conservative = 10
}

export enum RickInvestorTxt {
	Aggressive = 'Aggressive',
	Moderate = 'Moderate',
	Conservative = 'Conservative'
}
export const useRickAssessment = defineStore('rick-assessment', () => {
	const userStore = useUserStore()
	const riskSet = ref(false)
	const rickShow = ref(false)
	const rickInfo = reactive({
		setInfo: {}
	})

	const dd = computed(() => getItem('showRickSet'))
	const showRickSet = ref(dd.value)
	const getUuid = computed(() => userStore.traderInfo.id)
	const inviteCode = computed(() => userStore.traderInfo.inviteCode)
	const userAccount = computed(() => userStore.traderInfo.userAccount)
	const getRick = () => {
		if (!getUuid.value) return
		followApi
			.fetchFollowRick({
				uid: getUuid.value
			})
			.then((res) => {
				if (res && res.totalScore) {
					riskSet.value = true
					rickInfo.setInfo = res
					// 因为是是10分制，所以*10[计算都是百分制]
					areaValueData.value = [
						res.basicSupport * 10,
						res.investmentPreference * 10,
						res.investmentKnowledge * 10,
						res.riskTolerance * 10,
						res.liquidity * 10
					]
					const setDate = areaData.value.map((item, index) => {
						return {
							...item,
							num: areaValueData.value[index]
						}
					})
					areaData.value = setDate
					type.value = res.investorType
				}
			})
	}
	const closeSet = () => {
		if (!riskSet.value) return
		showRickSet.value = true
		setItem('showRickSet', true)
	}
	const investorType = computed(() => {
		return function (totalScore: any) {
			return totalScore > 35
				? RickInvestorTxt.Aggressive
				: totalScore > 25
					? RickInvestorTxt.Moderate
					: RickInvestorTxt.Conservative
		}
	})
	function openRickSet() {
		showRickSet.value = false
		setItem('showRickSet', false)
	}
	const type = ref(RickInvestorTxt.Conservative)
	const leverInfo = computed(() => {
		const info = {
			Conservative: {
				// 保守
				features: i18n.global.t('rick.txt80'),
				tactics: i18n.global.t('rick.txt81'),
				advise: i18n.global.t('rick.txt82'),
				title: i18n.global.t('rick.txt79')
			},
			Moderate: {
				// 稳健
				features: i18n.global.t('rick.txt84'),
				tactics: i18n.global.t('rick.txt85'),
				advise: i18n.global.t('rick.txt86'),
				title: i18n.global.t('rick.txt83')
			},
			Aggressive: {
				// 激进
				features: i18n.global.t('rick.txt88'),
				tactics: i18n.global.t('rick.txts89'),
				advise: i18n.global.t('rick.txts90'),
				title: i18n.global.t('rick.txt87')
			}
		}
		return info[type.value]
	})
	const areaValueData = ref([35, 30, 40, 40, 50]) as any
	const conAreaData = computed(() => {
		return [
			{ name: i18n.global.t('rick.txt95'), type: 'basicSupport', max: 100, num: 35 }, // 基础知识
			{ name: i18n.global.t('rick.txt58'), type: 'investmentPreference', max: 100, num: 30 }, // 投资偏好
			{ name: i18n.global.t('rick.txt25'), type: 'investmentKnowledge', max: 100, num: 40 }, // 投资知识
			{ name: i18n.global.t('rick.txt94'), type: 'riskTolerance', max: 100, num: 40 }, //风险承受
			{ name: i18n.global.t('rick.txt32'), type: 'liquidity', max: 100, num: 50 } // 资金流动性
		].map((item, index) => {
			return {
				...item,
				num: areaValueData[index]
			}
		})
	})
	const areaData = ref([
		{
			name: i18n.global.t('rick.txt95'),
			text: 'rick.txt95',
			type: 'basicSupport',
			max: 100,
			num: 35
		}, // 基础知识
		{
			name: i18n.global.t('rick.txt58'),
			text: 'rick.txt58',
			type: 'investmentPreference',
			max: 100,
			num: 30
		}, // 投资偏好
		{
			name: i18n.global.t('rick.txt25'),
			text: 'rick.txt25',
			type: 'investmentKnowledge',
			max: 100,
			num: 40
		}, // 投资知识
		{
			name: i18n.global.t('rick.txt94'),
			text: 'rick.txt94',
			type: 'riskTolerance',
			max: 100,
			num: 40
		}, //风险承受
		{ name: i18n.global.t('rick.txt32'), text: 'rick.txt32', type: 'liquidity', max: 100, num: 50 } // 资金流动性
	])

	const option = ref({
		title: {
			// text: '雷达图'
		},
		legend: {
			show: false
		},

		radar: {
			// shape: 'circle',
			center: ['50%', '50%'],
			radius: '70%',
			top: '60%',
			triggerEvent: true,
			name: {
				color: 'rgba(255, 255, 255, 0.48)',
				fontSize: 12,
				formatter: function (value: any) {
					// console.log(indicator)
					// var num = indicator.num;
					return value
					// return value + '(' + num + '人)';
				}
			},
			nameGap: '1',
			indicator: conAreaData.value,
			splitArea: {
				show: false,
				areaStyle: {}
			},

			axisLine: {
				//
				lineStyle: {
					color: 'rgba(255, 255, 255, 0)'
				}
			},
			splitLine: {
				lineStyle: {
					width: 1,
					color: 'rgba(255, 255, 255, 0.2)'
				}
			}
		},

		series: [
			{
				// name: '区域分布',
				type: 'radar',
				areaStyle: {
					normal: {
						color: 'rgba(255, 185, 4, 0.1)'
					}
				},
				symbolSize: 0,
				lineStyle: {
					normal: {
						color: 'rgba(255, 206, 31, 1)',
						width: 2
					}
				},
				data: [
					{
						value: areaValueData,
						name: '人数'
					}
				]
			}
		]
	})
	const optionData = computed(() => {
		return {
			...option.value
		}
	})
	return {
		optionData,
		rickShow,
		RickInvestorType,
		RickInvestorTxt,
		type,
		investorType,
		userAccount,
		inviteCode,
		areaData,
		option,
		getUuid,
		riskSet,
		showRickSet,
		leverInfo,
		conAreaData,
		getRick,
		closeSet,
		openRickSet
	}
})
