import Link from "next/link";
import styles from "./Navbar.module.css";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/auth";
import { RxAvatar } from "react-icons/rx";
import ProfileComponent from "../ProfileComponent";
import Image from "next/image";
import logo1 from "@/public/HomePage/abt-left-crop.png";
import logo2 from "@/public/HomePage/logo2.png";
import { GiHamburgerMenu } from "react-icons/gi";
import Sidebar from "../Sidebar";
import { CiMail, CiPhone } from "react-icons/ci";

const navOptions = [
	{
		name: "RESIDENTIAL",
		link: "/residential",
	},
	{
		name: "COMMERCIAL",
		link: "/commercial",
	},
	{
		name: "IT PARKS",
		link: "/itparks",
	},
	{
		name: "WAREHOUSES",
		link: "/warehouses",
	},
];

const Navbar = async () => {
	const session = await getServerSession(authOptions);
	return (
		<nav
			className={`${styles["navbar-con"]} relative lg:mx-10 mx-2 h-16 py-5 font-imfell flex justify-between items-center`}
		>
			<div className={"min-w-1/2 flex  flex-row items-center justify-start"}>
				<Link href="/">
					{/* <h1 className={`${styles["nav-title"]} mr-10`}>
						<span className={styles["captilize"]}>E</span>LITE
						<span className={styles["captilize"]}>Z</span>ONES.IN
					</h1> */}
					<div className={styles.logomain}>
						<Image
							className={styles.logo1}
							src={logo1}
							alt="logo1"
						/>
						<Image
							className={styles.logo2}
							src={logo2}
							alt="logo2"
						/>
					</div>
				</Link>
				<ul
					className={
						"lg:flex hidden flex-grow flex-row gap-5 items-center h-full font-inter text-[14px] leading-[21px]"
					}
				>
					{navOptions.map((item, index) => {
						return (
							<Link
								key={index}
								className={"text-center"}
								href={item.link}
							>
								{item.name}
							</Link>
						);
					})}
				</ul>
			</div>

			<div className="max-w-1/2 lg:flex hidden justify-end  font-inter  items-center">
				<div className="xl:flex flex-row pr-5 hidden">
					<div className="flex flex-row font-inter justify-center items-center p-[6px] gap-3 ">
						<CiPhone
							className="text-primary"
							size={22}
						/>
						<a
							href="tel:9876543210"
							className="text-[14px] text-text_secondary font-handsiliguri font-[400]"
						>
							+91 98765 43210
						</a>
					</div>
					<div className="flex flex-row font-inter justify-center items-center p-[6px] gap-3 ">
						<CiMail
							className="text-primary"
							size={22}
						/>
						<a href="mailto:info@globalscholars.com">
							<div className="text-[14px] text-text_secondary font-handsiliguri font-[400]">
								info@elitezones.com
							</div>
						</a>
					</div>
				</div>
				<ProfileComponent session={session} />
			</div>
			<div className={"lg:hidden flex"}>
				<Sidebar />
			</div>
		</nav>
	);
};

export default Navbar;
