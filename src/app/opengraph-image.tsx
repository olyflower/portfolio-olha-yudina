import { ImageResponse } from "next/og";

export const alt = "Olha Yudina — Software Engineer | Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
	return new ImageResponse(
		<div
			style={{
				width: "100%",
				height: "100%",
				display: "flex",
				background: "#FFF8E7",
				padding: 56,
			}}
		>
			<div
				style={{
					flex: 1,
					display: "flex",
					flexDirection: "column",
					justifyContent: "space-between",
					background: "#FFFFFF",
					border: "6px solid #111111",
					borderRadius: 40,
					boxShadow: "16px 16px 0 #111111",
					padding: "52px 64px",
					color: "#111111",
				}}
			>
				<div style={{ display: "flex", alignItems: "center", gap: 20 }}>
					<div
						style={{
							display: "flex",
							background: "#FFD43B",
							border: "5px solid #111111",
							borderRadius: 18,
							padding: "4px 18px",
							fontSize: 40,
							fontWeight: 700,
						}}
					>
						OY
					</div>
					<div
						style={{
							display: "flex",
							background: "#B7F5C8",
							border: "4px solid #111111",
							borderRadius: 999,
							padding: "8px 22px",
							fontSize: 26,
							fontWeight: 700,
						}}
					>
						Open to work · Remote
					</div>
				</div>

				<div style={{ display: "flex", flexDirection: "column" }}>
					<div
						style={{
							fontSize: 96,
							fontWeight: 700,
							letterSpacing: -3,
							lineHeight: 1,
						}}
					>
						Olha Yudina
					</div>
					<div style={{ fontSize: 42, marginTop: 18 }}>
						Software Engineer · Full-Stack Developer
					</div>
				</div>

				<div
					style={{
						display: "flex",
						alignSelf: "flex-start",
						background: "#2D5BFF",
						color: "#FFFFFF",
						border: "4px solid #111111",
						borderRadius: 18,
						padding: "10px 24px",
						fontSize: 28,
						fontWeight: 700,
					}}
				>
					React · Next.js · Django · Python · AI
				</div>
			</div>
		</div>,
		size,
	);
}
