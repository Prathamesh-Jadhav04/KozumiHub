/**
 * LUMINARY — Design System Master Index
 *
 * Single import point for the entire component library.
 *
 * Usage:
 *   import { Button, MediaCard, SectionTitle } from '@/components'
 *
 * Or import from specific modules for better tree-shaking:
 *   import { Button } from '@/components/buttons/button'
 */

/* ── Buttons ─────────────────────────────────────────────────── */
export {
  Button,
  IconButton,
  buttonVariants,
} from './buttons/button'
export type { ButtonProps, IconButtonProps } from './buttons/button'

/* ── Typography ──────────────────────────────────────────────── */
export {
  Heading,
  HeroTitle,
  SectionTitle,
  CardTitle,
  Text,
  Prose,
  headingVariants,
  textVariants,
} from './typography'
export type { HeadingProps, HeroTitleProps, SectionTitleProps, CardTitleProps, TextProps } from './typography'

/* ── Badges ──────────────────────────────────────────────────── */
export {
  Badge,
  GenreTag,
  RatingBadge,
  StatusBadge,
  CategoryChip,
  FilterChip,
  badgeVariants,
} from './badges'
export type { BadgeProps, GenreTagProps, RatingBadgeProps, StatusBadgeProps, CategoryChipProps, FilterChipProps } from './badges'

/* ── Cards ───────────────────────────────────────────────────── */
export {
  MediaCard,
  FeaturedCard,
  CompactCard,
  HorizontalCard,
  OverlayCard,
  GridCard,
} from './cards'
export type {
  BaseCardProps,
  MediaCardProps,
  FeaturedCardProps,
  HorizontalCardProps,
  OverlayCardProps,
} from './cards'

/* ── Inputs ──────────────────────────────────────────────────── */
export {
  InputField,
  SearchBar,
  SearchOverlay,
  SearchSuggestionItem,
  inputVariants,
} from './inputs'
export type { InputFieldProps, SearchBarProps, SearchOverlayProps, SearchSuggestion } from './inputs'

/* ── Layouts ─────────────────────────────────────────────────── */
export {
  Container,
  SectionWrapper,
  GridLayout,
  FlexLayout,
  BentoGrid,
  BentoCell,
  ScrollRow,
  ScrollItem,
  PageWrapper,
  Divider,
} from './layouts'
export type {
  ContainerProps,
  SectionWrapperProps,
  GridLayoutProps,
  FlexLayoutProps,
  BentoGridProps,
  BentoCellProps,
  ScrollRowProps,
  ScrollItemProps,
  PageWrapperProps,
} from './layouts'

/* ── Loaders ─────────────────────────────────────────────────── */
export {
  Skeleton,
  CardSkeleton,
  GridSkeleton,
  SectionHeaderSkeleton,
  LoadingSpinner,
  LoadingOverlay,
  EmptyState,
  ErrorState,
} from './loaders'
export type { SkeletonProps, EmptyStateProps, ErrorStateProps } from './loaders'

/* ── Overlays ────────────────────────────────────────────────── */
export {
  Modal,
  ModalTrigger,
  ModalContent,
  ModalHeader,
  ModalTitle,
  ModalDescription,
  ModalBody,
  ModalFooter,
  ModalClose,
  Drawer,
  GlassPanel,
  FloatingPanel,
  Backdrop,
} from './overlays'
export type { ModalContentProps, DrawerProps, GlassPanelProps, FloatingPanelProps } from './overlays'

/* ── Motion ──────────────────────────────────────────────────── */
export {
  FadeIn,
  FadeUp,
  FadeDown,
  ScaleIn,
  RevealOnScroll,
  StaggerContainer,
  StaggerItem,
  PresenceWrapper,
  HoverCardMotion,
  PageTransition,
  TextReveal,
} from './motion/wrappers'
export type { RevealOnScrollProps, StaggerContainerProps, HoverCardMotionProps, TextRevealProps } from './motion/wrappers'

/* ── Shared ──────────────────────────────────────────────────── */
export { SectionHeader } from './shared/section-header'
export type { SectionHeaderProps } from './shared/section-header'

/* ── UI Primitives ───────────────────────────────────────────── */
export { Tooltip, Separator, ScrollArea } from './ui/primitives'
export type { TooltipProps, ScrollAreaProps } from './ui/primitives'

/* ── Layout (Navbar, Footer) ─────────────────────────────────── */
export { Navbar } from './layout/navbar'
export { Footer } from './layout/footer'
