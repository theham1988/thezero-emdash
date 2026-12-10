/**
 * Hero variants for /invest-sati, picked by the ad group in utm_content, so the
 * page title, H1 and intro repeat what the visitor searched for (Google Ads
 * landing page experience). Text must not contain quotes or apostrophes: the
 * English strings are also swapped inside the page's inline script.
 */
export interface Variant {
	title: string;
	description: string;
	h1: string;
	intro: string;
	/** Set for a non-English variant: only the server-rendered copy is swapped. */
	lang?: string;
}

const TAIL = "The Zero Phuket";

export const INVEST_VARIANTS: Record<string, Variant> = {
	AG_Phuket_Condo: {
		title: `Phuket Condos for Sale | Freehold Beachside Condos from 4.67M THB | ${TAIL}`,
		description:
			"Phuket condos for sale direct from an award-winning UK developer. Beachside apartments in Bang Tao and Nai Yang, studios to penthouses. Freehold for foreign buyers from 4.67M THB.",
		h1: "Phuket Condos for Sale, <span>Direct From the Developer</span>",
		intro:
			"Two beachside condo projects in Phuket, Thailand, by an award-winning UK developer. Apartments from studios to penthouses in Bang Tao and Nai Yang. Freehold for foreign buyers from 4.67M THB.",
	},
	AG_BangTao: {
		title: `Bang Tao Condos for Sale | The Zero Bang Tao, Phuket | ${TAIL}`,
		description:
			"Bang Tao condo for sale direct from the developer. 85 residences near Boat Avenue and Bang Tao Beach, Phuket. 85% sold, first keys Q1 2027. Freehold for foreign buyers.",
		h1: "Bang Tao Condos for Sale, <span>85% Sold</span>",
		intro:
			"The Zero Bang Tao: 85 residences near Boat Avenue and Bang Tao Beach, Phuket, with a 25m rooftop pool. 85% sold, first keys Q1 2027. Property direct from a UK developer, freehold for foreign buyers.",
	},
	AG_NaiYang: {
		title: `Nai Yang Condos for Sale | 350m From Nai Yang Beach, Phuket | ${TAIL}`,
		description:
			"Nai Yang condo for sale, 350m from Nai Yang Beach and under 10 minutes from Phuket Airport. Studios to penthouse suites, two show units open daily. Freehold from 4.67M THB.",
		h1: "Nai Yang Condos for Sale, <span>350m From the Beach</span>",
		intro:
			"Silhouette by The Zero in Nai Yang, Phuket: property 350m from Nai Yang Beach, under 10 minutes from Phuket Airport. Studios to penthouse suites, two show units open daily. Freehold from 4.67M THB.",
	},
	AG_Phuket_Invest: {
		title: `Phuket Property Investment | Hotel-Managed Condos from 4.67M THB | ${TAIL}`,
		description:
			"Phuket property investment direct from an award-winning UK developer. Two beachside condo projects in Thailand with an optional hotel-managed rental programme. Freehold from 4.67M THB.",
		h1: "Phuket Property Investment, <span>Hotel-Managed</span>",
		intro:
			"Invest in Phuket property direct from an award-winning UK developer. Two beachside condo projects in Thailand with an optional hotel-managed rental programme. Freehold for foreign buyers from 4.67M THB.",
	},
	AG_Thailand_Condo: {
		title: `Condos for Sale in Thailand | Beachside Phuket Condos from 4.67M THB | ${TAIL}`,
		description:
			"Condos for sale in Thailand, on Phuket. Two beachside projects by an award-winning UK developer, apartments from studios to penthouses. Freehold for foreign buyers from 4.67M THB.",
		h1: "Condos for Sale in Thailand, <span>Beachside in Phuket</span>",
		intro:
			"Buy a condo in Thailand direct from an award-winning UK developer. Two beachside projects in Phuket, apartments from studios to penthouses. Freehold for foreign buyers from 4.67M THB.",
	},
	AG_Thailand_Property: {
		title: `Thailand Property for Sale | Freehold for Foreign Buyers from 4.67M THB | ${TAIL}`,
		description:
			"Thailand property for sale that foreigners can own freehold. Two beachside condo developments in Phuket by an award-winning UK developer. Real estate from 4.67M THB.",
		h1: "Thailand Property for Sale, <span>Freehold for Foreigners</span>",
		intro:
			"Property in Thailand that foreign buyers can own freehold: two beachside condo developments in Phuket by an award-winning UK developer. Thailand real estate from 4.67M THB, hotel-managed.",
	},
	AG_RU_Phuket: {
		lang: "ru",
		title: `Недвижимость на Пхукете | Квартиры от застройщика от 4,67 млн бат | ${TAIL}`,
		description:
			"Недвижимость на Пхукете от британского застройщика. Квартиры в новостройках у пляжей Банг Тао и Най Янг, Таиланд. Фрихолд для иностранцев, от 4,67 млн бат.",
		h1: "Недвижимость на Пхукете <span>под управлением отеля</span>",
		intro:
			"Купить квартиру на Пхукете напрямую от британского застройщика: два проекта у пляжей Банг Тао и Най Янг, Таиланд. Новостройки, фрихолд для иностранцев, от 4,67 млн бат.",
	},
};
