'use client';
import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (cursorRef.current) {
        cursorRef.current.style.left = mouseX + 'px';
        cursorRef.current.style.top = mouseY + 'px';
      }
    };

    const animateFollower = () => {
      followerX += (mouseX - followerX) * 0.12;
      followerY += (mouseY - followerY) * 0.12;
      if (followerRef.current) {
        followerRef.current.style.left = followerX + 'px';
        followerRef.current.style.top = followerY + 'px';
      }
      requestAnimationFrame(animateFollower);
    };

    const onEnterLink = () => {
      if (cursorRef.current) cursorRef.current.style.transform = 'translate(-50%, -50%) scale(2.5)';
      if (followerRef.current) followerRef.current.style.transform = 'translate(-50%, -50%) scale(1.5)';
    };
    const onLeaveLink = () => {
      if (cursorRef.current) cursorRef.current.style.transform = 'translate(-50%, -50%) scale(1)';
      if (followerRef.current) followerRef.current.style.transform = 'translate(-50%, -50%) scale(1)';
    };

    document.addEventListener('mousemove', onMove);
    animateFollower();

    const links = document.querySelectorAll('a, button');
    links.forEach(l => { l.addEventListener('mouseenter', onEnterLink); l.addEventListener('mouseleave', onLeaveLink); });

    return () => { document.removeEventListener('mousemove', onMove); };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed w-3 h-3 rounded-full pointer-events-none z-[99999] mix-blend-multiply"
        style={{ background: '#680404', transform: 'translate(-50%, -50%)', transition: 'transform 0.2s ease' }}
      />
      <div
        ref={followerRef}
        className="fixed w-9 h-9 rounded-full pointer-events-none z-[99998]"
        style={{ border: '1.5px solid #680404', transform: 'translate(-50%, -50%)', opacity: 0.5, transition: 'transform 0.3s ease' }}
      />
    </>
  );
}
