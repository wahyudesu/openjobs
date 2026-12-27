import { CornerRightUp } from "lucide-react";
import { useState } from "react";
import { useAutoResizeTextarea } from "@/components/hooks/use-auto-resize-textarea";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

interface AIInputProps {
	id?: string;
	placeholder?: string;
	minHeight?: number;
	maxHeight?: number;
	defaultValue?: string;
	onSubmit?: (value: string) => void;
	className?: string;
}

export function AIInput({
	id = "ai-input",
	placeholder = "Type your message...",
	minHeight = 52,
	maxHeight = 200,
	defaultValue = "",
	onSubmit,
	className,
}: AIInputProps) {
	const { textareaRef, adjustHeight } = useAutoResizeTextarea({
		minHeight,
		maxHeight,
	});
	const [inputValue, setInputValue] = useState(defaultValue);

	const handleReset = () => {
		if (!inputValue.trim()) return;
		onSubmit?.(inputValue);
		setInputValue("");
		adjustHeight(true);
	};

	return (
		<div className={cn("w-full py-4", className)}>
			<div className="relative mx-auto w-full max-w-xl">
				<Textarea
					id={id}
					placeholder={placeholder}
					className={cn(
						"max-w-xl rounded-3xl bg-black/5 pr-16 pl-6 dark:bg-white/5",
						"placeholder:text-black/50 dark:placeholder:text-white/50",
						"border-none ring-black/20 dark:ring-white/20",
						"text-wrap text-black dark:text-white",
						"resize-none overflow-y-auto",
						"focus-visible:ring-0 focus-visible:ring-offset-0",
						"transition-[height] duration-100 ease-out",
						"py-[16px] leading-[1.2]",
						`min-h-[${minHeight}px]`,
						`max-h-[${maxHeight}px]`,
						"[&::-webkit-resizer]:hidden",
					)}
					ref={textareaRef}
					value={inputValue}
					onChange={(e) => {
						setInputValue(e.target.value);
						adjustHeight();
					}}
					onKeyDown={(e) => {
						if (e.key === "Enter" && !e.shiftKey) {
							e.preventDefault();
							handleReset();
						}
					}}
				/>

				<button
					onClick={handleReset}
					type="button"
					className={cn(
						"absolute top-1/2 right-3 -translate-y-1/2",
						"rounded-xl bg-black/5 px-1 py-1 dark:bg-white/5",
						"transition-all duration-200",
						inputValue
							? "scale-100 opacity-100"
							: "pointer-events-none scale-95 opacity-0",
					)}
				>
					<CornerRightUp className="h-4 w-4 text-black/70 dark:text-white/70" />
				</button>
			</div>
		</div>
	);
}
