import type { TurningMode } from '@/types/slides'

export const ANIMATION_DEFAULT_DURATION = 1000
export const ANIMATION_DEFAULT_TRIGGER = 'click'
export const ANIMATION_CLASS_PREFIX = 'animate__'

export const ENTER_ANIMATIONS = [
  {
    type: 'bounce',
    name: 'editor.animation.types.bounce',
    children: [
      { name: 'editor.animation.enter.bounceIn', value: 'bounceIn' },
      { name: 'editor.animation.enter.bounceInLeft', value: 'bounceInLeft' },
      { name: 'editor.animation.enter.bounceInRight', value: 'bounceInRight' },
      { name: 'editor.animation.enter.bounceInUp', value: 'bounceInUp' },
      { name: 'editor.animation.enter.bounceInDown', value: 'bounceInDown' },
    ],
  },
  {
    type: 'fade',
    name: 'editor.animation.types.fade',
    children: [
      { name: 'editor.animation.enter.fadeIn', value: 'fadeIn' },
      { name: 'editor.animation.enter.fadeInDown', value: 'fadeInDown' },
      { name: 'editor.animation.enter.fadeInDownBig', value: 'fadeInDownBig' },
      { name: 'editor.animation.enter.fadeInLeft', value: 'fadeInLeft' },
      { name: 'editor.animation.enter.fadeInLeftBig', value: 'fadeInLeftBig' },
      { name: 'editor.animation.enter.fadeInRight', value: 'fadeInRight' },
      { name: 'editor.animation.enter.fadeInRightBig', value: 'fadeInRightBig' },
      { name: 'editor.animation.enter.fadeInUp', value: 'fadeInUp' },
      { name: 'editor.animation.enter.fadeInUpBig', value: 'fadeInUpBig' },
      { name: 'editor.animation.enter.fadeInTopLeft', value: 'fadeInTopLeft' },
      { name: 'editor.animation.enter.fadeInTopRight', value: 'fadeInTopRight' },
      { name: 'editor.animation.enter.fadeInBottomLeft', value: 'fadeInBottomLeft' },
      { name: 'editor.animation.enter.fadeInBottomRight', value: 'fadeInBottomRight' },
    ],
  },
  {
    type: 'rotate',
    name: 'editor.animation.types.rotate',
    children: [
      { name: 'editor.animation.enter.rotateIn', value: 'rotateIn' },
      { name: 'editor.animation.enter.rotateInDownLeft', value: 'rotateInDownLeft' },
      { name: 'editor.animation.enter.rotateInDownRight', value: 'rotateInDownRight' },
      { name: 'editor.animation.enter.rotateInUpLeft', value: 'rotateInUpLeft' },
      { name: 'editor.animation.enter.rotateInUpRight', value: 'rotateInUpRight' },
    ],
  },
  {
    type: 'zoom',
    name: 'editor.animation.types.zoom',
    children: [
      { name: 'editor.animation.enter.zoomIn', value: 'zoomIn' },
      { name: 'editor.animation.enter.zoomInDown', value: 'zoomInDown' },
      { name: 'editor.animation.enter.zoomInLeft', value: 'zoomInLeft' },
      { name: 'editor.animation.enter.zoomInRight', value: 'zoomInRight' },
      { name: 'editor.animation.enter.zoomInUp', value: 'zoomInUp' },
    ],
  },
  {
    type: 'slide',
    name: 'editor.animation.types.slide',
    children: [
      { name: 'editor.animation.enter.slideInDown', value: 'slideInDown' },
      { name: 'editor.animation.enter.slideInLeft', value: 'slideInLeft' },
      { name: 'editor.animation.enter.slideInRight', value: 'slideInRight' },
      { name: 'editor.animation.enter.slideInUp', value: 'slideInUp' },
    ],
  },
  {
    type: 'flip',
    name: 'editor.animation.types.flip',
    children: [
      { name: 'editor.animation.enter.flipInX', value: 'flipInX' },
      { name: 'editor.animation.enter.flipInY', value: 'flipInY' },
    ],
  },
  {
    type: 'back',
    name: 'editor.animation.types.back',
    children: [
      { name: 'editor.animation.enter.backInDown', value: 'backInDown' },
      { name: 'editor.animation.enter.backInLeft', value: 'backInLeft' },
      { name: 'editor.animation.enter.backInRight', value: 'backInRight' },
      { name: 'editor.animation.enter.backInUp', value: 'backInUp' },
    ],
  },
  {
    type: 'lightSpeed',
    name: 'editor.animation.types.lightSpeed',
    children: [
      { name: 'editor.animation.enter.lightSpeedInRight', value: 'lightSpeedInRight' },
      { name: 'editor.animation.enter.lightSpeedInLeft', value: 'lightSpeedInLeft' },
    ],
  },
]

export const EXIT_ANIMATIONS = [
  {
    type: 'bounce',
    name: 'editor.animation.types.bounce',
    children: [
      { name: 'editor.animation.exit.bounceOut', value: 'bounceOut' },
      { name: 'editor.animation.exit.bounceOutLeft', value: 'bounceOutLeft' },
      { name: 'editor.animation.exit.bounceOutRight', value: 'bounceOutRight' },
      { name: 'editor.animation.exit.bounceOutUp', value: 'bounceOutUp' },
      { name: 'editor.animation.exit.bounceOutDown', value: 'bounceOutDown' },
    ],
  },
  {
    type: 'fade',
    name: 'editor.animation.types.fade',
    children: [
      { name: 'editor.animation.exit.fadeOut', value: 'fadeOut' },
      { name: 'editor.animation.exit.fadeOutDown', value: 'fadeOutDown' },
      { name: 'editor.animation.exit.fadeOutDownBig', value: 'fadeOutDownBig' },
      { name: 'editor.animation.exit.fadeOutLeft', value: 'fadeOutLeft' },
      { name: 'editor.animation.exit.fadeOutLeftBig', value: 'fadeOutLeftBig' },
      { name: 'editor.animation.exit.fadeOutRight', value: 'fadeOutRight' },
      { name: 'editor.animation.exit.fadeOutRightBig', value: 'fadeOutRightBig' },
      { name: 'editor.animation.exit.fadeOutUp', value: 'fadeOutUp' },
      { name: 'editor.animation.exit.fadeOutUpBig', value: 'fadeOutUpBig' },
      { name: 'editor.animation.exit.fadeOutTopLeft', value: 'fadeOutTopLeft' },
      { name: 'editor.animation.exit.fadeOutTopRight', value: 'fadeOutTopRight' },
      { name: 'editor.animation.exit.fadeOutBottomLeft', value: 'fadeOutBottomLeft' },
      { name: 'editor.animation.exit.fadeOutBottomRight', value: 'fadeOutBottomRight' },
    ],
  },
  {
    type: 'rotate',
    name: 'editor.animation.types.rotate',
    children: [
      { name: 'editor.animation.exit.rotateOut', value: 'rotateOut' },
      { name: 'editor.animation.exit.rotateOutDownLeft', value: 'rotateOutDownLeft' },
      { name: 'editor.animation.exit.rotateOutDownRight', value: 'rotateOutDownRight' },
      { name: 'editor.animation.exit.rotateOutUpLeft', value: 'rotateOutUpLeft' },
      { name: 'editor.animation.exit.rotateOutUpRight', value: 'rotateOutUpRight' },
    ],
  },
  {
    type: 'zoom',
    name: 'editor.animation.types.zoom',
    children: [
      { name: 'editor.animation.exit.zoomOut', value: 'zoomOut' },
      { name: 'editor.animation.exit.zoomOutDown', value: 'zoomOutDown' },
      { name: 'editor.animation.exit.zoomOutLeft', value: 'zoomOutLeft' },
      { name: 'editor.animation.exit.zoomOutRight', value: 'zoomOutRight' },
      { name: 'editor.animation.exit.zoomOutUp', value: 'zoomOutUp' },
    ],
  },
  {
    type: 'slide',
    name: 'editor.animation.types.slide',
    children: [
      { name: 'editor.animation.exit.slideOutDown', value: 'slideOutDown' },
      { name: 'editor.animation.exit.slideOutLeft', value: 'slideOutLeft' },
      { name: 'editor.animation.exit.slideOutRight', value: 'slideOutRight' },
      { name: 'editor.animation.exit.slideOutUp', value: 'slideOutUp' },
    ],
  },
  {
    type: 'flip',
    name: 'editor.animation.types.flip',
    children: [
      { name: 'editor.animation.exit.flipOutX', value: 'flipOutX' },
      { name: 'editor.animation.exit.flipOutY', value: 'flipOutY' },
    ],
  },
  {
    type: 'back',
    name: 'editor.animation.types.back',
    children: [
      { name: 'editor.animation.exit.backOutDown', value: 'backOutDown' },
      { name: 'editor.animation.exit.backOutLeft', value: 'backOutLeft' },
      { name: 'editor.animation.exit.backOutRight', value: 'backOutRight' },
      { name: 'editor.animation.exit.backOutUp', value: 'backOutUp' },
    ],
  },
  {
    type: 'lightSpeed',
    name: 'editor.animation.types.lightSpeed',
    children: [
      { name: 'editor.animation.exit.lightSpeedOutRight', value: 'lightSpeedOutRight' },
      { name: 'editor.animation.exit.lightSpeedOutLeft', value: 'lightSpeedOutLeft' },
    ],
  },
]

export const ATTENTION_ANIMATIONS = [
  {
    type: 'shake',
    name: 'editor.animation.types.shake',
    children: [
      { name: 'editor.animation.attention.shakeX', value: 'shakeX' },
      { name: 'editor.animation.attention.shakeY', value: 'shakeY' },
      { name: 'editor.animation.attention.headShake', value: 'headShake' },
      { name: 'editor.animation.attention.swing', value: 'swing' },
      { name: 'editor.animation.attention.wobble', value: 'wobble' },
      { name: 'editor.animation.attention.tada', value: 'tada' },
      { name: 'editor.animation.attention.jello', value: 'jello' },
    ],
  },
  {
    type: 'other',
    name: 'editor.animation.types.other',
    children: [
      { name: 'editor.animation.attention.bounce', value: 'bounce' },
      { name: 'editor.animation.attention.flash', value: 'flash' },
      { name: 'editor.animation.attention.pulse', value: 'pulse' },
      { name: 'editor.animation.attention.rubberBand', value: 'rubberBand' },
      { name: 'editor.animation.attention.heartBeat', value: 'heartBeat' },
    ],
  },
]

interface SlideAnimation {
  label: string
  value: TurningMode
}

export const SLIDE_ANIMATIONS: SlideAnimation[] = [
  { label: 'editor.animation.slide.no', value: 'no' },
  { label: 'editor.animation.slide.random', value: 'random' },
  { label: 'editor.animation.slide.slideX', value: 'slideX' },
  { label: 'editor.animation.slide.slideY', value: 'slideY' },
  { label: 'editor.animation.slide.slideX3D', value: 'slideX3D' },
  { label: 'editor.animation.slide.slideY3D', value: 'slideY3D' },
  { label: 'editor.animation.slide.fade', value: 'fade' },
  { label: 'editor.animation.slide.rotate', value: 'rotate' },
  { label: 'editor.animation.slide.scaleY', value: 'scaleY' },
  { label: 'editor.animation.slide.scaleX', value: 'scaleX' },
  { label: 'editor.animation.slide.scale', value: 'scale' },
  { label: 'editor.animation.slide.scaleReverse', value: 'scaleReverse' },
]