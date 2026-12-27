import { createFileRoute } from "@tanstack/react-router";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/_app/login")({
	component: LoginPage,
});

function LoginPage() {
	const [showPassword, setShowPassword] = useState(false);
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");

	function handleSubmit(e: React.FormEvent) {
		e.preventDefault();
		// dummy — belum ada auth
		alert(`Login dengan: ${email}`);
	}

	return (
		<main className="flex min-h-0 flex-col items-center justify-center px-4">
			<div className="w-full max-w-sm">
				{/* Logo / brand */}
				<div className="mb-8 text-center">
					<h1 className="text-2xl font-bold tracking-tight">
						Masuk ke OpenJobs
					</h1>
					<p className="text-muted-foreground mt-1 text-sm">
						Temukan lowongan kerja terbaik untukmu
					</p>
				</div>

				<form onSubmit={handleSubmit} className="flex flex-col gap-4">
					{/* Email */}
					<div className="flex flex-col gap-1.5">
						<label
							htmlFor="email"
							className="text-foreground text-sm font-medium"
						>
							Email
						</label>
						<input
							id="email"
							type="email"
							autoComplete="email"
							required
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							placeholder="nama@email.com"
							className="border-input bg-background placeholder:text-muted-foreground focus:ring-ring/50 h-10 w-full rounded-lg border px-3 text-sm transition-shadow outline-none focus:ring-2"
						/>
					</div>

					{/* Password */}
					<div className="flex flex-col gap-1.5">
						<div className="flex items-center justify-between">
							<label
								htmlFor="password"
								className="text-foreground text-sm font-medium"
							>
								Password
							</label>
							<button
								type="button"
								className="text-muted-foreground text-xs underline-offset-4 hover:underline"
							>
								Lupa password?
							</button>
						</div>
						<div className="relative">
							<input
								id="password"
								type={showPassword ? "text" : "password"}
								autoComplete="current-password"
								required
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								placeholder="••••••••"
								className="border-input bg-background placeholder:text-muted-foreground focus:ring-ring/50 h-10 w-full rounded-lg border px-3 pr-10 text-sm transition-shadow outline-none focus:ring-2"
							/>
							<button
								type="button"
								onClick={() => setShowPassword((v) => !v)}
								className="text-muted-foreground hover:text-foreground absolute top-1/2 right-3 -translate-y-1/2"
								aria-label={
									showPassword ? "Sembunyikan password" : "Tampilkan password"
								}
							>
								{showPassword ? (
									<EyeOff className="size-4" />
								) : (
									<Eye className="size-4" />
								)}
							</button>
						</div>
					</div>

					{/* Submit */}
					<button
						type="submit"
						className="bg-foreground text-background mt-1 h-10 w-full rounded-lg text-sm font-medium transition-opacity hover:opacity-90 active:opacity-80"
					>
						Masuk
					</button>
				</form>

				{/* Divider */}
				<div className="my-6 flex items-center gap-3">
					<div className="bg-border h-px flex-1" />
					<span className="text-muted-foreground text-xs">atau</span>
					<div className="bg-border h-px flex-1" />
				</div>

				{/* Google SSO (dummy) */}
				<button
					type="button"
					className="border-border bg-background text-foreground hover:bg-muted flex h-10 w-full items-center justify-center gap-2 rounded-lg border text-sm font-medium transition-colors"
				>
					<svg className="size-4" viewBox="0 0 24 24" aria-hidden>
						<path
							d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
							fill="#4285F4"
						/>
						<path
							d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
							fill="#34A853"
						/>
						<path
							d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
							fill="#FBBC05"
						/>
						<path
							d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
							fill="#EA4335"
						/>
					</svg>
					Masuk dengan Google
				</button>

				{/* Register link */}
				<p className="text-muted-foreground mt-6 text-center text-sm">
					Belum punya akun?{" "}
					<button
						type="button"
						className="text-foreground font-medium underline-offset-4 hover:underline"
					>
						Daftar sekarang
					</button>
				</p>
			</div>
		</main>
	);
}
