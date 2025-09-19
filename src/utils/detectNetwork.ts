// 判断这个提币地址是属于什么网络（以下为需求）
// 币种简称	链全名		当前我们支持的相关链	地址前缀	地址长度
// BTC		Bitcoin		BTC						1或者3		[26,36]
// ETH		Ethereum	ETH、TRX、BNB、POL		0x			[42]
// TRX		tron		TRX						T			34
// LTC		Litecoin							L或者M		[26,36]
// DASH		DASH								X			[26,36]
// XRP		Ripple								r			[34]
// 提示：TRX地址有两种类型，即波场地址格式或者以太坊地址格式。以太坊地址是0x41开头，波场地址是T开头
export function detectNetwork(
	address: string,
	mainnet: string
): { network: string; protocol: string } | null {
	if (/^(1|3|bc1)[a-zA-Z0-9]{25,35}$/.test(address)) {
		// Bitcoin (1/3/bc1, 长度26–36)
		return { network: 'Bitcoin', protocol: 'Mainnet' }
	} else if (/^0x[a-fA-F0-9]{40}$/.test(address)) {
		// 地址是 0x 开头，长度42的十六进制地址
		// 特殊处理：如果是 0x41 开头，且指定主网为 TRON，则当作 TRON 地址
		if (address.toLowerCase().startsWith('0x41') && /tron/i.test(mainnet)) {
			return { network: 'Tron(TRC20)', protocol: 'TRC20' }
		}
		// 默认按 EVM 网络处理
		let networkName = ''
		switch (mainnet.toLowerCase()) {
			case 'ethereum':
			case 'ethereum(erc20)':
				networkName = 'Ethereum(ERC20)'
				break
			case 'tok':
				networkName = 'TOK'
				break
			case 'bsc':
			case 'bep20':
			case 'bnb':
			case 'bnb smart chain':
			case 'bnb smart chain(bep20)':
				networkName = 'BNB Smart Chain(BEP20)'
				break
			case 'polygon':
				networkName = 'Polygon'
				break
			default:
				networkName = 'Unknown EVM-Compatible Network'
				break
		}

		return { network: networkName, protocol: 'EVM' }
	} else if (/^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(address)) {
		// Tron TRC20 (T开头, 长度34)
		// base58格式
		return { network: 'Tron(TRC20)', protocol: 'TRC20' }
	} else if (/^[LM][a-zA-Z0-9]{25,35}$/.test(address)) {
		// Litecoin (L/M, 长度26–36)
		return { network: 'Litecoin', protocol: 'Mainnet' }
	} else if (/^X[a-zA-Z0-9]{25,35}$/.test(address)) {
		// DASH (X, 长度26–36)
		return { network: 'DASH', protocol: 'Mainnet' }
	} else if (/^r[a-zA-Z0-9]{33}$/.test(address)) {
		// Ripple (r, 长度34)
		return { network: 'Ripple', protocol: 'Mainnet' }
	} else {
		// 不匹配任何已知规则
		return null
	}
}
