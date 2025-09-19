<script setup lang="ts">
import { ref, computed, onMounted, watch, onUnmounted } from 'vue'
import BaseIcon from '@/components/base/icon/index.vue'
import { useRoute } from 'vue-router'
const route = useRoute()
import { useWindowResize } from '@/hooks/useWindowResize'
const { isWeb } = useWindowResize()
const customerShow = ref(false)
const timer: any = ref(null)
const simulateClick = () => {
	document.getElementById('launcher')?.contentWindow.document.querySelector('button').click()
}
const isShowLaucher = computed(() => {
	const paths = [
		'/my/assets',
		'/futures',
		'/community',
		'/stFuture',
		'/spot',
		'/copy-trade',
		'/convert'
	]
	return !paths.some((path) => route.fullPath.includes(path)) && route.path !== '/'
})
const messageList = [
	'消息传送窗口',
	'Messaging window',
	'メッセージングウィンドウ',
	'Окно обмена сообщениями',
	'傳訊視窗',
	'메시징 창',
	'Fenêtre de messagerie',
	'Ventana de mensajería',
	'Janela de mensagens',
	'Cửa sổ nhắn tin',
	'Finestra di messaggistica',
	'Fereastra pentru mesagerie', // 罗马尼亚
	'Okno správ', // 斯洛伐克语
	'Okno za sporočila', // 斯洛文尼亚语
	'Meddelandefönster', // 瑞典语
	'Mesajlaşma penceresi', // 土耳其语
	'Вікно повідомлень', // 乌克兰语
	'Üzenetküldési ablak', // 匈牙利语
	'Ziņojumapmaiņas logs', //拉脱维亚语
	'Okno komunikatora', // 波兰语
	'Прозорец за текстови съобщения', // 保加利亚语
	'Okno posílání zpráv', // 捷克语
	'Messaging-vindue', // 丹麦语
	'Παράθυρο ανταλλαγής μηνυμάτων', // 希腊语
	'Messaging-Fenster' // 德语
]
const closedList = [
	'关闭消息',
	'Close message',
	'メッセージを閉じる',
	'Закрыть сообщение',
	'關閉來自公司的訊息',
	'회사에서 보낸 메시지 닫기',
	'Fermer le message',
	'Cerrar mensaje',
	'Fechar mensagem',
	'Đóng tin nhắn',
	'Chiudi messaggio',
	'Închidere mesaj de la companie',
	'Zatvoriť správu',
	'Zaprite sporočilo',
	'Stäng meddelande',
	'Mesajı kapat',
	'Закрити повідомлення',
	'Üzenet bezárása',
	'Vállalati üzenet',
	'Aizvērt ziņojumu',
	'Zamknij wiadomość',
	'Затваряне на съобщението',
	'Zavřít zprávu',
	'Luk meddelelse',
	'Κλείσιμο μηνύματος',
	'Nachricht schließen'
]
const companyList = [
	'来自公司的消息',
	'Message from company',
	'会社からのメッセージ',
	'Сообщение от компании',
	'來自公司的訊息',
	'회사에서 보낸 메시지',
	'Message de la compagnie',
	'Mensaje de la compañía',
	'Mensagem da empresa',
	'Tin nhắn từ công ty',
	'Messaggio dall’azienda',
	'Mesaj de la companie',
	'Správa od spoločnosti',
	'Sporočilo podjetja',
	'Meddelande från företag',
	'Şirketten mesaj',
	'Повідомлення від компанії',
	'Ziņojums no uzņēmuma',
	'Wiadomość od firmy',
	'Съобщение от компанията',
	'Zpráva od společnosti',
	'Meddelelse fra firma',
	'Μήνυμα από εταιρεία',
	'Nachricht vom Unternehmen'
]
const unreadList = ['未读消息的数量'] // 4
watch(
	() => route.path,
	() => {
		checkShowLaucher()
	},
	{
		deep: true
	}
)
const checkShowLaucher = () => {
	clearInterval(timer.value)
	timer.value = setInterval(() => {
		const iframes = document.getElementsByTagName('iframe')
		for (let i = 0; i < iframes.length; i++) {
			if (messageList.includes(iframes[i].title)) {
				customerShow.value = iframes[i].getAttribute('tabindex') === '0' ? true : false
			}
			if (closedList.includes(iframes[i].title)) {
				iframes[i].style.setProperty('display', 'none')
			}
			if (companyList.includes(iframes[i].title)) {
				iframes[i].style.setProperty('display', 'none')
			}
			if (unreadList.includes(iframes[i].title)) {
				if (isShowLaucher.value || isWeb.value) {
					iframes[i].style.setProperty('display', 'block')
				} else {
					iframes[i].style.setProperty('display', 'none')
				}
			}
		}
	}, 500)
}
onUnmounted(() => {
	clearInterval(timer.value)
})
onMounted(() => {
	checkShowLaucher()
})
</script>
<template>
	<div
		v-if="isShowLaucher || isWeb || customerShow"
		class="fixed customer cursor-pointer bottom-[64px] right-[14px] z-[10] overflow-hidden bg-background-inverse-primary rounded-full rounded-br-none"
		@click="simulateClick">
		<base-icon
			class="customer_tran text-text-inverse-primary"
			:class="[!customerShow ? 'top-[6px]' : 'top-[-100%]']"
			:size="32"
			name="common/customer-black"></base-icon>
		<div
			class="ml-1 text-style-medium-700 text-text-inverse-primary"
			:class="[customerShow ? 'customer_text1' : 'customer_text']">
			Support
		</div>
		<base-icon
			:size="32"
			:class="[customerShow ? 'top-[6px]' : 'top-[100%]']"
			name="common/customer-down"
			class="customer_tran text-text-inverse-primary"></base-icon>
	</div>
</template>
<style scoped lang="scss">
.customer_text {
	opacity: 0;
	width: 0px;
	transition:
		opacity 0.3s ease,
		width 0.3s ease;
}

.customer {
	min-width: 44px;
	height: 44px;
	.customer_text,
	.customer_text1 {
		margin-top: 12px;
		opacity: 0;
		width: 0px;
		transition:
			opacity 0.3s ease,
			width 0.3s ease;
	}
	&:hover {
		.customer_text {
			opacity: 1;
			width: 103px !important;
			padding-left: 42px;
			transition:
				opacity 0.3s ease,
				width 0.3s ease;
		}
	}
}
.customer_tran {
	position: absolute;
	left: 6px;
	transition: top 0.5s cubic-bezier(0.66, 0, 0.12, 1) 0s;
}
</style>
