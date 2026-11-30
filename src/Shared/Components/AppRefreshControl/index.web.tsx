import { colors } from "@/Shared/Styles/commonStyles";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Easing,
  type RefreshControlProps,
  View,
  ViewInstance,
} from "react-native";
import Logo from "../../../../assets/Images/logo.svg";
import {
  CLICK_BLOCK_DISTANCE,
  LOGO_HEIGHT,
  LOGO_WIDTH,
  MAX_PULL,
  PULL_RESISTANCE,
  PULL_THRESHOLD,
  REFRESHING_HEIGHT,
  RETURN_TRANSITION,
  styles,
} from "./styles";

export function AppRefreshControl({
  refreshing,
  onRefresh,
  enabled = true,
  progressViewOffset = 0,
  style,
  children,
}: RefreshControlProps) {
  const containerRef = useRef<ViewInstance>(null);
  const contentRef = useRef<ViewInstance>(null);
  const onRefreshRef = useRef(onRefresh);
  const refreshingRef = useRef(refreshing);

  const [pull, setPull] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [pulse] = useState(() => new Animated.Value(1));

  useEffect(() => {
    onRefreshRef.current = onRefresh;
    refreshingRef.current = refreshing;
  }, [onRefresh, refreshing]);

  useEffect(() => {
    const content = contentRef.current as unknown as HTMLElement | null;

    if (content)
      content.style.transition = dragging ? "none" : RETURN_TRANSITION;
  }, [dragging]);

  useEffect(() => {
    if (!refreshing) return;

    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1.12,
          duration: 450,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: false,
        }),
        Animated.timing(pulse, {
          toValue: 1,
          duration: 450,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: false,
        }),
      ]),
    );

    loop.start();

    return () => {
      loop.stop();
      pulse.setValue(1);
    };
  }, [refreshing, pulse]);

  useEffect(() => {
    const container = containerRef.current as unknown as HTMLElement | null;
    const content = contentRef.current as unknown as HTMLElement | null;

    if (!container || !content || !enabled) return;

    const element = container;
    const scrollerParent = content;
    let startY: number | null = null;
    let distance = 0;

    function getScroller() {
      return scrollerParent.firstElementChild as HTMLElement | null;
    }

    function start(y: number) {
      if (refreshingRef.current) return;

      const scroller = getScroller();

      if (!scroller || scroller.scrollTop > 0) return;

      startY = y;
      distance = 0;
    }

    function move(y: number, event: Event) {
      if (startY === null) return;

      const delta = y - startY;

      if (delta <= 0) {
        if (distance > 0) {
          distance = 0;
          setPull(0);
        }
        return;
      }

      if (distance === 0) setDragging(true);

      distance = Math.min(delta * PULL_RESISTANCE, MAX_PULL);
      element.style.userSelect = "none";

      if (event.cancelable) event.preventDefault();

      setPull(distance);
    }

    function blockNextClick() {
      function stop(event: MouseEvent) {
        event.stopPropagation();
        event.preventDefault();
      }

      window.addEventListener("click", stop, { capture: true, once: true });
      setTimeout(() => window.removeEventListener("click", stop, true), 0);
    }

    function end() {
      if (startY === null) return;

      const shouldRefresh = distance >= PULL_THRESHOLD;

      if (distance > CLICK_BLOCK_DISTANCE) blockNextClick();

      startY = null;
      distance = 0;
      element.style.userSelect = "";

      if (shouldRefresh) {
        refreshingRef.current = true;
        onRefreshRef.current?.();
      }

      setDragging(false);
      setPull(0);
    }

    function handleTouchStart(event: TouchEvent) {
      start(event.touches[0].clientY);
    }

    function handleTouchMove(event: TouchEvent) {
      move(event.touches[0].clientY, event);
    }

    function handleMouseDown(event: MouseEvent) {
      if (event.button === 0) start(event.clientY);
    }

    function handleMouseMove(event: MouseEvent) {
      move(event.clientY, event);
    }

    element.addEventListener("touchstart", handleTouchStart, { passive: true });
    element.addEventListener("touchmove", handleTouchMove, { passive: false });
    element.addEventListener("touchend", end);
    element.addEventListener("touchcancel", end);
    element.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", end);

    return () => {
      element.removeEventListener("touchstart", handleTouchStart);
      element.removeEventListener("touchmove", handleTouchMove);
      element.removeEventListener("touchend", end);
      element.removeEventListener("touchcancel", end);
      element.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", end);
    };
  }, [enabled]);

  const offset = dragging ? pull : refreshing ? REFRESHING_HEIGHT : 0;
  const progress = refreshing ? 1 : Math.min(pull / PULL_THRESHOLD, 1);

  return (
    <View ref={containerRef} style={[styles.container, style]}>
      <View
        pointerEvents="none"
        style={[
          styles.indicator,
          { top: progressViewOffset, height: offset, opacity: progress },
        ]}
      >
        <Animated.View
          style={{
            transform: [{ scale: refreshing ? pulse : 0.8 + progress * 0.2 }],
          }}
        >
          <Logo
            width={LOGO_WIDTH}
            height={LOGO_HEIGHT}
            color={colors.primary}
          />
        </Animated.View>
      </View>

      <View
        ref={contentRef}
        style={[styles.content, { transform: [{ translateY: offset }] }]}
      >
        {children}
      </View>
    </View>
  );
}
