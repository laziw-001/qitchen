import { createBrowserRouter } from 'react-router'
import RootLayout from '../layouts/RootLayout'
import Home from '../pages/Home'
import Navigation from '../pages/Navigation'

export const routes = createBrowserRouter([
	{
		path: '/',
		element: <RootLayout />,
		children: [
			{ index: true, element: <Home/> },
			{ path: 'about', element: 'about' },
			{ path: 'menu', element: 'menu' },
			{ path: 'contact', element: 'contact' },
			{ path: 'blog', element: 'blog' },
			{ path: 'reservation', element: 'reservation' },
			{ path: 'navigation', element: <Navigation/> },
		],
	},
])
