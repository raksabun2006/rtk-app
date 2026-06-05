'use client'
import { useAppDispatch } from '@/store/hook';
import { Button } from './ui/button'
import { increment, reset } from '@/features/countSlice/countSlice';

export default function ButtonComponent() {
    const dispatch = useAppDispatch();
  return (
    <div>
      <Button onClick={() => dispatch(increment())}>Increment</Button>
      <Button onClick={() => dispatch(increment())}>Increment</Button>
       <Button onClick={() => dispatch(reset())}>Reset</Button>
    </div>
  )
}
