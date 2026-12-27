export type PreviewMode = "iframe" | "proxy";

export interface Job {
	id: string;
	title: string;
	company: string;
	location: string;
	source: string;
	mode: PreviewMode;
	url: string;
}

const SOURCES: Record<string, { name: string; mode: PreviewMode }> = {
	jobstreet: { name: "JobStreet", mode: "proxy" },
	pintarnya: { name: "Pintarnya", mode: "iframe" },
	toploker: { name: "Toploker", mode: "iframe" },
	indeed: { name: "Indeed", mode: "proxy" },
	kitalulus: { name: "KitaLulus", mode: "iframe" },
	hiredtoday: { name: "HiredToday", mode: "proxy" },
	linkedin: { name: "LinkedIn", mode: "proxy" },
	karircom: { name: "Karir.com", mode: "iframe" },
	getredy: { name: "GetRedy", mode: "iframe" },
	glints: { name: "Glints", mode: "proxy" },
	lokerid: { name: "Loker.id", mode: "proxy" },
	dealls: { name: "Dealls", mode: "proxy" },
	kalibrr: { name: "Kalibrr", mode: "proxy" },
	karirhub: { name: "Karirhub Kemnaker", mode: "proxy" },
};

export const SOURCE_SITES: { name: string; url: string; mode: PreviewMode }[] =
	[
		{ name: "JobStreet", url: "https://www.jobstreet.co.id/", mode: "proxy" },
		{ name: "Pintarnya", url: "https://pintarnya.com/", mode: "iframe" },
		{ name: "Toploker", url: "https://toploker.com/", mode: "iframe" },
		{ name: "Indeed", url: "https://id.indeed.com/", mode: "proxy" },
		{ name: "KitaLulus", url: "https://id.kitalulus.com/", mode: "iframe" },
		{ name: "HiredToday", url: "https://www.hiredtoday.com/", mode: "proxy" },
		{ name: "LinkedIn", url: "https://id.linkedin.com/", mode: "proxy" },
		{ name: "Karir.com", url: "https://karir.com/", mode: "iframe" },
		{ name: "GetRedy", url: "https://www.getredy.id/", mode: "iframe" },
		{ name: "Glints", url: "https://glints.com/", mode: "proxy" },
		{ name: "Loker.id", url: "https://www.loker.id/", mode: "proxy" },
		{ name: "Dealls", url: "https://dealls.com/", mode: "proxy" },
		{ name: "Kalibrr", url: "https://www.kalibrr.id/", mode: "proxy" },
		{
			name: "Karirhub Kemnaker",
			url: "https://karirhub.kemnaker.go.id/",
			mode: "proxy",
		},
	];

export const JOBS: Job[] = [
	// ── GROUP 1 ──────────────────────────────────────────────────────────────

	// Pintarnya
	{
		id: "pintarnya-1",
		title: "Call Center",
		location: "Gambir, Kota Adm. Jakarta Pusat",
		company: "PT DANA PURNA INVESTAMA",
		source: SOURCES.pintarnya.name,
		mode: SOURCES.pintarnya.mode,
		url: "https://pintarnya.com/lowongan/call-center-1204011",
	},
	{
		id: "pintarnya-2",
		title: "Saales Officer - Cideng",
		location: "Gambir, Kota Adm. Jakarta Pusat",
		company: "Astra Credit Companies",
		source: SOURCES.pintarnya.name,
		mode: SOURCES.pintarnya.mode,
		url: "https://pintarnya.com/lowongan/saales-officer-1172050",
	},
	{
		id: "pintarnya-3",
		title: "Rider Sales Kopi Keliling",
		location: "Gambir, Kota Adm. Jakarta Pusat",
		company: "Kopi Kuy",
		source: SOURCES.pintarnya.name,
		mode: SOURCES.pintarnya.mode,
		url: "https://pintarnya.com/lowongan/rider-sales-1193318",
	},

	// Toploker
	{
		id: "toploker-1",
		title: "Cook",
		location: "Surabaya",
		company: "Depot Terasa Nikmat",
		source: SOURCES.toploker.name,
		mode: SOURCES.toploker.mode,
		url: "https://toploker.com/loker/cook-8",
	},
	{
		id: "toploker-2",
		title: "Leader Waiter/Waitress",
		location: "Surabaya",
		company: "Depot Terasa Nikmat",
		source: SOURCES.toploker.name,
		mode: SOURCES.toploker.mode,
		url: "https://toploker.com/loker/leader-waiter-waitress",
	},
	{
		id: "toploker-3",
		title: "Steward",
		location: "Surabaya",
		company: "Depot Terasa Nikmat",
		source: SOURCES.toploker.name,
		mode: SOURCES.toploker.mode,
		url: "https://toploker.com/loker/steward-4",
	},

	// ── GROUP 2 ──────────────────────────────────────────────────────────────

	// KitaLulus
	{
		id: "kitalulus-1",
		title:
			"Gabung Freelance Online Admin WFH Dapat Uang Jajan Tanpa KTP 10.000-60.0000 -DL",
		location: "Jakarta Timur, DKI Jakarta",
		company: "Misi Seru - KitaLulus",
		source: SOURCES.kitalulus.name,
		mode: SOURCES.kitalulus.mode,
		url: "https://www.kitalulus.com/lowongan/detail/seri-iv-misi-seru-freelance-wfh-dapatkan-reward-10-v4fb",
	},
	{
		id: "kitalulus-2",
		title: "Team Leader",
		location: "Kota Semarang, Jawa Tengah",
		company: "PT Danarta Anugrah Divina (DAD)",
		source: SOURCES.kitalulus.name,
		mode: SOURCES.kitalulus.mode,
		url: "https://www.kitalulus.com/lowongan/detail/team-leader-cvcu",
	},

	// HiredToday
	{
		id: "hiredtoday-1",
		title: "Staff Teknisi Wireless",
		location: "Kuta, Badung, Bali",
		company: "PT. Prestasi Piranti Informasi",
		source: SOURCES.hiredtoday.name,
		mode: SOURCES.hiredtoday.mode,
		url: "https://www.hiredtoday.com/en/jobs-detail/staff-teknisi-wireless-kuta",
	},
	{
		id: "hiredtoday-2",
		title: "Chief Engineer",
		location: "Ubud, Gianyar, Bali",
		company: "PT Wanderlands Management Group",
		source: SOURCES.hiredtoday.name,
		mode: SOURCES.hiredtoday.mode,
		url: "https://www.hiredtoday.com/en/jobs-detail/chief-engineer-ubud",
	},
	{
		id: "hiredtoday-3",
		title: "Business Development (Jakarta)",
		location: "Cengkareng Barat, Jakarta Barat, DKI Jakarta",
		company: "Sekawan Media",
		source: SOURCES.hiredtoday.name,
		mode: SOURCES.hiredtoday.mode,
		url: "https://www.hiredtoday.com/en/jobs-detail/business-development-jakarta-cengkareng-barat",
	},

	// ── GROUP 3 ──────────────────────────────────────────────────────────────

	// LinkedIn
	{
		id: "linkedin-1",
		title: "Guest Relation Officer - Mandarin Speaker",
		location: "Surabaya, East Java, Indonesia",
		company: "Marriott International",
		source: SOURCES.linkedin.name,
		mode: SOURCES.linkedin.mode,
		url: "https://id.linkedin.com/jobs/view/guest-relation-officer-mandarin-speaker-at-marriott-international-4450322501",
	},
	{
		id: "linkedin-2",
		title: "Director of Sales",
		location: "Greater Surabaya",
		company: "Novotel Hotels",
		source: SOURCES.linkedin.name,
		mode: SOURCES.linkedin.mode,
		url: "https://id.linkedin.com/jobs/view/director-of-sales-at-novotel-hotels-4494020165",
	},
	{
		id: "linkedin-3",
		title: "Data Scientist",
		location: "Jakarta Metropolitan Area",
		company: "Kredivo Group",
		source: SOURCES.linkedin.name,
		mode: SOURCES.linkedin.mode,
		url: "https://id.linkedin.com/jobs/view/data-scientist-at-kredivo-group-4324980219",
	},

	// GetRedy
	{
		id: "getredy-1",
		title: "Sales Promotor - Bodebek & Karawang",
		location:
			"Depok, Kab. Bogor, Kota Bogor, Kota Bekasi, Kab. Bekasi, Karawang",
		company: "PT INTRIAS MANDIRI SEJATI",
		source: SOURCES.getredy.name,
		mode: SOURCES.getredy.mode,
		url: "https://www.getredy.id/lowongan/detail/8074-sales-promotor---bodebek--karawang",
	},
	{
		id: "getredy-2",
		title: "Sales Promotor - Jawa Barat",
		location:
			"Bandung, Cianjur, Cirebon, Garut, Sukabumi, dan kabupaten/kota lain di Jawa Barat",
		company: "PT INTRIAS MANDIRI SEJATI",
		source: SOURCES.getredy.name,
		mode: SOURCES.getredy.mode,
		url: "https://www.getredy.id/lowongan/detail/8073-sales-promotor---jawa-barat",
	},
	{
		id: "getredy-3",
		title: "Staff HRD",
		location: "Bantul, DI Yogyakarta",
		company: "PT GLOBAL JET EXPRESS CABANG YOGYAKARTA",
		source: SOURCES.getredy.name,
		mode: SOURCES.getredy.mode,
		url: "https://www.getredy.id/lowongan/detail/8072-staff-hrd",
	},

	// ── GROUP 4 ──────────────────────────────────────────────────────────────

	// Glints
	{
		id: "glints-1",
		title: "Driver (Domisili Bali)",
		location: "Denpasar, Bali",
		company: "UD. Duta Pangan",
		source: SOURCES.glints.name,
		mode: SOURCES.glints.mode,
		url: "https://glints.com/id/opportunities/jobs/driver-domisili-bali/3a20817f-08bb-4074-923f-4a834fb956a6",
	},
	{
		id: "glints-2",
		title: "Supir Pengiriman",
		location: "Denpasar, Bali",
		company: "UD. Duta Pangan",
		source: SOURCES.glints.name,
		mode: SOURCES.glints.mode,
		url: "https://glints.com/id/opportunities/jobs/supir-pengiriman/8b58db45-9a9d-43dd-9bf2-8bb1e3d1c1ea",
	},
	{
		id: "glints-3",
		title: "Sales FMCG",
		location: "Denpasar, Bali",
		company: "UD. Duta Pangan",
		source: SOURCES.glints.name,
		mode: SOURCES.glints.mode,
		url: "https://glints.com/id/opportunities/jobs/sales-fmcg/6f0615c4-908b-4e4c-a2fc-6f75ef50c5af",
	},

	// Loker.id
	{
		id: "lokerid-1",
		title: "IT Support",
		location: "Malang",
		company: "PT Singhasari Teknologi Perkasa",
		source: SOURCES.lokerid.name,
		mode: SOURCES.lokerid.mode,
		url: "https://www.loker.id/information-technology/help-desk-it-support/it-support-pt-singhasari-teknologi-perkasa-malang.html",
	},
	{
		id: "lokerid-2",
		title: "Teknisi Handphone & Laptop",
		location: "Badung",
		company: "PT SITCOMASIA",
		source: SOURCES.lokerid.name,
		mode: SOURCES.lokerid.mode,
		url: "https://www.loker.id/pekerjaan-umum/teknisi/teknisi-handphone-laptop-pt-sitcomasia-badung.html",
	},
	{
		id: "lokerid-3",
		title: "Teknisi AC",
		location: "Jakarta Pusat",
		company: "PT SITCOMASIA",
		source: SOURCES.lokerid.name,
		mode: SOURCES.lokerid.mode,
		url: "https://www.loker.id/pekerjaan-umum/teknisi/teknisi-ac-pt-sitcomasia-jakarta-pusat-3.html",
	},

	// Karirhub Kemnaker
	{
		id: "karirhub-1",
		title: "Operator Produksi",
		location: "Nagasari, Serang Baru, Kab. Bekasi, Jawa Barat",
		company: "Yamazaki Indonesia",
		source: SOURCES.karirhub.name,
		mode: SOURCES.karirhub.mode,
		url: "https://karirhub.kemnaker.go.id/lowongan-dalam-negeri/lowongan/operator-produksi-01a19b6e-a65f-70e1-9a1b-6443243da9de",
	},
	{
		id: "karirhub-2",
		title: "Account Executive",
		location: "Pondok Bambu, Duren Sawit, Kota Adm. Jakarta Timur, DKI Jakarta",
		company: "PT Indi Notokreasi",
		source: SOURCES.karirhub.name,
		mode: SOURCES.karirhub.mode,
		url: "https://karirhub.kemnaker.go.id/lowongan-dalam-negeri/lowongan/account-executive-ecf65f76-ea66-4871-90ae-17583ac70a4b",
	},
	{
		id: "karirhub-3",
		title: "Partner Business Development",
		location:
			"Kuningan Barat, Mampang Prapatan, Kota Adm. Jakarta Selatan, DKI Jakarta",
		company: "PT. Huawei Tech Investment",
		source: SOURCES.karirhub.name,
		mode: SOURCES.karirhub.mode,
		url: "https://karirhub.kemnaker.go.id/lowongan-dalam-negeri/lowongan/partner-business-development-89e0646c-d542-4fa3-8090-de36c9199576",
	},

	// ── GROUP 5 ──────────────────────────────────────────────────────────────

	// Dealls
	{
		id: "dealls-1",
		title: "Digital Performance Analyst",
		location: "Jakarta Utara, Indonesia (On-site)",
		company: "PT. Karya Listrik Indonesia",
		source: SOURCES.dealls.name,
		mode: SOURCES.dealls.mode,
		url: "https://dealls.com/loker/digital-performance-analyst~pt-karya-listrik-indonesia",
	},
	{
		id: "dealls-2",
		title: "[Part-time] - Pengajar Bahasa Inggris - Kabupaten Kudus",
		location: "Kudus Regency, Indonesia (On-site)",
		company: "Ruangguru",
		source: SOURCES.dealls.name,
		mode: SOURCES.dealls.mode,
		url: "https://dealls.com/loker/part-time-pengajar-bahasa-inggris-103~ruangguru",
	},
	{
		id: "dealls-3",
		title: "[Part-time] - Pengajar Bahasa Inggris - Sumedang",
		location: "Sumedang Regency, Indonesia (On-site)",
		company: "Ruangguru",
		source: SOURCES.dealls.name,
		mode: SOURCES.dealls.mode,
		url: "https://dealls.com/loker/part-time-pengajar-bahasa-inggris-70~ruangguru",
	},

	// Kalibrr
	{
		id: "kalibrr-1",
		title: "Real Estate Business Developer",
		location: "Muntinlupa, Philippines (Hybrid)",
		company: "Decathlon Philippines",
		source: SOURCES.kalibrr.name,
		mode: SOURCES.kalibrr.mode,
		url: "https://www.kalibrr.com/c/decathlon-philippines/jobs/272606/real-estate-business-developer",
	},
	{
		id: "kalibrr-2",
		title: "Record to Report Accountant",
		location: "Pasig, Philippines (Hybrid)",
		company: "First Gen Corporation",
		source: SOURCES.kalibrr.name,
		mode: SOURCES.kalibrr.mode,
		url: "https://www.kalibrr.com/c/first-gas-power-corporation/jobs/274867/record-to-report-accountant-3",
	},
	{
		id: "kalibrr-3",
		title: "HR Governance, Compliance and Contract Risk Manager",
		location: "Quezon City, Philippines (Full time)",
		company: "Get Hooked 360, Inc.",
		source: SOURCES.kalibrr.name,
		mode: SOURCES.kalibrr.mode,
		url: "https://www.kalibrr.com/c/get-hooked-360-inc/jobs/272326/hr-governance-compliance-and-contract-risk-manager",
	},
];

export function searchJobs(query: string): Job[] {
	const q = query.trim().toLowerCase();
	if (!q) return JOBS;
	return JOBS.filter((job) =>
		[job.title, job.company, job.location, job.source]
			.join(" ")
			.toLowerCase()
			.includes(q),
	);
}

export function findJob(id: string): Job | undefined {
	return JOBS.find((job) => job.id === id);
}
