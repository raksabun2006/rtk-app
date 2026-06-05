'use client'

import { useAppSelector } from "@/store/hook";
import { RootState } from "@/store/store";

export default function GetCountComponent() {
  const count = useAppSelector((state: RootState) => state.count.value);
  return (
    <div>
      <p>Count: {count}</p>

    </div>
  )
}
