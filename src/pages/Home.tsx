import { ArrowRight, Facebook, Instagram, Twitter } from 'lucide-react'
import { useNavigate } from 'react-router'

export default function Home() {
	const navigate = useNavigate()
	return (
		<main className='max-w-[1440px] mx-auto'>
			{' '}

			<div className='p-6'>
				<div className='home-parent flex justify-between gap-2.5'>
					<div className="home-left flex items-end justify-between bg-[url('sushi-sensation.png')] h-[92vh] bg-cover bg-center w-[80%] rounded-2xl">
						<h1 className='text-[130px] w-[450px] text-[#EFE7D2] font-light leading-[110px] pl-10 pb-10 drop-shadow-lg'>
							Sushi Sensation
						</h1>
						<div className='header-icons flex gap-2 p-2 bg-[#0A0B0A] rounded-tl-[8px]'>
							<a>
								<Instagram className='text-[#EFE7D2] w-4' />
							</a>
							<a>
								<Facebook className='text-[#EFE7D2] w-4' />
							</a>
							<a>
								<Twitter className='text-[#EFE7D2] w-4' />
							</a>
						</div>
					</div>

					<div className='home-right'>
						<div className='home-right-parent h-full flex flex-col gap-2.5'>
							<div className="flex items-end justify-end bg-[url('home-image1.png')] h-[30vh] w-[300px] bg-center bg-cover rounded-2xl">
								<button
									className='flex items-center gap-2 bg-[#0A0B0A] text-[#EFE7D2] px-3 py-2 rounded-tl-2xl cursor-pointer'
									onClick={() => navigate('/menu')}
								>
									MENU
									<ArrowRight className='bg-[#18181880] text-[#EFE7D2] w-8 h-8 p-1 border-[1px] border-[#EFE7D226] rounded-full' />
								</button>
							</div>
							<div className="flex items-end justify-end bg-[url('home-image2.png')] h-[30vh] w-[300px] bg-center bg-cover rounded-2xl">
								<button
									className='flex items-center gap-2 bg-[#0A0B0A] text-[#EFE7D2] px-3 py-2 rounded-tl-2xl cursor-pointer'
									onClick={() => navigate('/reservation')}
								>
									RESERVATION
									<ArrowRight className='bg-[#18181880] text-[#EFE7D2] w-8 h-8 p-1 border-[1px] border-[#EFE7D226] rounded-full' />
								</button>
							</div>
							<div className="flex items-end justify-end bg-[url('home-image3.png')] h-[30vh] w-[300px] bg-center bg-cover rounded-2xl">
								<button
									className='flex items-center gap-2 bg-[#0A0B0A] text-[#EFE7D2] px-3 py-2 rounded-tl-2xl cursor-pointer'
									onClick={() => navigate('/restaurant')}
								>
									OUR RESTAURANT
									<ArrowRight className='bg-[#18181880] text-[#EFE7D2] w-8 h-8 p-1 border-[1px] border-[#EFE7D226] rounded-full' />
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
		</main>
	)
}
