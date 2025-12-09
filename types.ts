export enum LightMode {
  STATIC = '常亮',
  TWINKLE = '闪烁',
  OFF = '关闭'
}

export enum TreeColor {
  TRADITIONAL = '经典绿',
  FROSTED = '冰霜蓝',
  GOLDEN = '璀璨金'
}

export interface ChristmasState {
  lightMode: LightMode;
  treeColor: TreeColor;
  isSnowing: boolean;
}

export interface GreetingResponse {
  message: string;
  sender: string; // usually "Santa" or "Gemini Elf"
}