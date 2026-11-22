import React from "react";
import type { OreTextboxSize, OreTextboxState } from "../OreTextbox/OreTextbox";
import { IconClose, IconSearch } from "../../icons";

export interface OreSearchBoxProps
	extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
	size?: OreTextboxSize;
	invalid?: boolean;
	forceState?: OreTextboxState;
	onClear?: () => void;
}

export const OreSearchBox = React.forwardRef<HTMLInputElement, OreSearchBoxProps>(
	(
		{
			size = "md",
			invalid = false,
			forceState,
			disabled = false,
			value,
			onClear,
			className,
			placeholder = "Search...",
			...rest
		},
		ref
	) => {
		const isDisabled = disabled || forceState === "disabled";
		const hasValue = typeof value === "string" ? value.length > 0 : false;
		const classes = [
			"ore-textbox",
			"ore-textbox--search",
			`ore-textbox--${size}`,
			invalid ? "ore-textbox--invalid" : "",
			isDisabled ? "ore-textbox--disabled" : "",
			className ?? "",
		]
			.filter(Boolean)
			.join(" ");

		return (
			<div
				className={classes}
				data-state={forceState && forceState !== "default" ? forceState : undefined}
			>
				<div className="ore-textbox__content">
					<span className="ore-textbox__leading" aria-hidden="true">
						<IconSearch />
					</span>
					<input
						ref={ref}
						type="search"
						value={value}
						placeholder={placeholder}
						disabled={isDisabled}
						aria-invalid={invalid || undefined}
						className="ore-textbox__input"
						{...rest}
					/>
					{hasValue && onClear && !isDisabled && (
						<button
							type="button"
							onClick={onClear}
							aria-label="Clear search"
							className="ore-textbox__trailing ore-textbox__trailing--btn"
						>
							<IconClose />
						</button>
					)}
				</div>
			</div>
		);
	}
);

OreSearchBox.displayName = "OreSearchBox";
