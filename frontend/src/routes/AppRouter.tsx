import {
	Route,
	createBrowserRouter,
	createRoutesFromElements,
	RouterProvider,
} from 'react-router-dom';

import ProtectedRoute from './ProtectedRoute.tsx';
import PublicRoute from './PublicRoute.tsx';
import { ThemeProvider } from 'next-themes';
import { Toaster } from 'react-hot-toast';
import AuthCallback from '../pages/AuthCallback.tsx';

const router = createBrowserRouter(
	createRoutesFromElements(
		<>
			<Route element={<PublicRoute />}>
				<Route path="/" element={<Landing />} />
				<Route path="/signin" element={<Signin />} />
				<Route path="/signup" element={<Signup />} />
				<Route path="/auth/callback" element={<AuthCallback />} />
			</Route>

			<Route element={<ProtectedRoute />}>
				<Route path="/chats" element={<Chat />} />
				<Route path="/logout" element={<Logout />} />
			</Route>
		</>
	)
);

export default function App() {
	return (
		<ThemeProvider
			attribute="data-theme"
			defaultTheme="dark"
			enableSystem={false}
		>
			<Toaster
				position="top-right"
				toastOptions={{
					duration: 3000,
					style: {
						background: 'var(--surface)',
						color: 'var(--text)',
						border: '1px solid var(--border)',
					},
					success: {
						iconTheme: {
							primary: '#22c55e',
							secondary: '#fff',
						},
					},
					error: {
						iconTheme: {
							primary: '#ef4444',
							secondary: '#fff',
						},
					},
				}}
			/>

			<RouterProvider router={router} />
		</ThemeProvider>
	);
}