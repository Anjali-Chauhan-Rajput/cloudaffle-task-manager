import { useState } from "react"
import { cn } from "@/lib/utils"

function Switch({ className, checked, onCheckedChange, ...props }) {
  const [isOn, setIsOn] = useState(checked || false)

  const handleClick = () => {
    const newValue = !isOn
    setIsOn(newValue)
    if (onCheckedChange) onCheckedChange(newValue)
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={cn(
        "inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full px-0.5 transition-colors",
        isOn ? "bg-black justify-end" : "bg-gray-300 justify-start",
        className
      )}
      {...props}
    >
      <span className="block h-5 w-5 rounded-full bg-white shadow" />
    </button>
  )
}

export { Switch }