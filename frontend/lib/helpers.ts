export function formatIndianNumber(number: number | null) {
	if (!number) {
		return;
	}
	let numStr = number.toString();
	let [integerPart, fractionalPart] = numStr.split(".");
	let lastThreeDigits = integerPart.slice(-3);
	let otherDigits = integerPart.slice(0, -3);
	if (otherDigits.length > 0) {
		otherDigits = otherDigits.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
		integerPart = otherDigits + "," + lastThreeDigits;
	} else {
		integerPart = lastThreeDigits;
	}
	return fractionalPart ? integerPart + "." + fractionalPart : integerPart;
}
