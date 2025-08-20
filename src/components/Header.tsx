import { Menu } from 'lucide-react'
import { useNavigate } from 'react-router'

export default function Header() {
	const navigate = useNavigate()
	return (
		
		<header className="absolute top-10 left-10 bg-[#0A0B0A] w-[455px] flex h-[55px] items-center gap-3.5 rounded-[10px] p-2 z-50">
		<button className="border-2 border-[#EFE7D226] rounded-[5px] p-1.5 bg-[#18181880]">
			<Menu className="text-[#EFE7D2]" onClick={()=>navigate('/navigation')} />
		</button>
		<img src="qitchen-logo.svg" alt="Qitchen Logo" />
		<nav className="text-[#EFE7D2] flex gap-4 items-center ml-2">
			<a href="/menu">Menu</a>
			<a href="/about">About</a>
			<button className="border-2 rounded-[5px] border-[#EFE7D226] p-1.5">
				BOOK A TABLE
			</button>
		</nav>
	</header>
	

	)
}
