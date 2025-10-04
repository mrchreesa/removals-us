export interface ITeam2CardData {
	src: string;
	name: string;
	designation: string;
	href: string;
	fbIcon: React.ReactNode;
	twitterIcon: React.ReactNode;
	instaIcon: React.ReactNode;
	linkedinIcon: React.ReactNode;
}
export const Team2CardData: ITeam2CardData[] = [
	{
		src: "/img/team/1.jpg",
		name: "David Thompson",
		designation: "Operations Manager",
		href: "/",
		fbIcon: <i className="lab la-facebook" aria-hidden="true"></i>,
		twitterIcon: <i className="lab la-twitter" aria-hidden="true"></i>,
		linkedinIcon: <i className="lab la-linkedin" aria-hidden="true"></i>,
		instaIcon: <i className="lab la-instagram" aria-hidden="true"></i>,
	},
	{
		src: "/img/team/2.jpg",
		name: "Sarah Mitchell",
		designation: "Customer Service Lead",
		href: "/",
		fbIcon: <i className="lab la-facebook" aria-hidden="true"></i>,
		twitterIcon: <i className="lab la-twitter" aria-hidden="true"></i>,
		linkedinIcon: <i className="lab la-linkedin" aria-hidden="true"></i>,
		instaIcon: <i className="lab la-instagram" aria-hidden="true"></i>,
	},
	{
		src: "/img/team/3.jpg",
		name: "Mike Rodriguez",
		designation: "Senior Removal Specialist",
		href: "/",
		fbIcon: <i className="lab la-facebook" aria-hidden="true"></i>,
		twitterIcon: <i className="lab la-twitter" aria-hidden="true"></i>,
		linkedinIcon: <i className="lab la-linkedin" aria-hidden="true"></i>,
		instaIcon: <i className="lab la-instagram" aria-hidden="true"></i>,
	},
	{
		src: "/img/team/4.jpg",
		name: "Jenny Clarke",
		designation: "Courier Coordinator",
		href: "/",
		fbIcon: <i className="lab la-facebook" aria-hidden="true"></i>,
		twitterIcon: <i className="lab la-twitter" aria-hidden="true"></i>,
		linkedinIcon: <i className="lab la-linkedin" aria-hidden="true"></i>,
		instaIcon: <i className="lab la-instagram" aria-hidden="true"></i>,
	},
];
