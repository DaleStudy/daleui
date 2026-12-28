import type { Meta, StoryObj } from "@storybook/react-vite";
import { css } from "../../../styled-system/css";
import { hstack, vstack } from "../../../styled-system/patterns";
import { Button } from "./Button";
import { Icon } from "../Icon/Icon";

export default {
  component: Button,
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/mQ2ETYC6LXGOwVETov3CgO/Dale-UI-Kit?node-id=4126-32397",
    },
  },
  args: {
    children: "시작하기",
    variant: "solid",
    size: "md",
    tone: "brand",
    type: "button",
    disabled: false,
    singleLine: false,
    fullWidth: false,
    loading: false,
  },
  argTypes: {
    children: {
      control: "text",
    },
    disabled: {
      description: "버튼의 비활성화 여부",
    },
    tone: {
      description: "색상 강조",
    },
    onClick: {
      description: "버튼 클릭 시 실행되는 함수",
      control: false,
    },
  },
} satisfies Meta<typeof Button>;

export const Basic: StoryObj<typeof Button> = {};

export const Tone: StoryObj<typeof Button> = {
  args: {
    variant: "ghost",
  },

  render: (args) => {
    return (
      <div className={vstack({ gap: "16" })}>
        <Button {...args} tone="brand">
          브랜드 버튼
        </Button>
        <Button {...args} tone="neutral">
          중립 버튼
        </Button>
        <Button {...args} tone="danger">
          위험 버튼
        </Button>
      </div>
    );
  },

  argTypes: {
    tone: {
      control: false,
    },
  },
};

export const Variants: StoryObj<typeof Button> = {
  args: {
    tone: "neutral",
  },

  render: (args) => {
    return (
      <div className={vstack({ gap: "16" })}>
        <Button {...args} variant="solid">
          솔리드 버튼
        </Button>
        <Button {...args} variant="outline">
          아웃라인 버튼
        </Button>
        <Button {...args} variant="ghost">
          고스트 버튼
        </Button>
      </div>
    );
  },

  argTypes: {
    children: {
      control: false,
    },
    variant: {
      control: false,
    },
  },
};

export const Sizes: StoryObj<typeof Button> = {
  render: (args) => {
    return (
      <div className={vstack({ gap: "16" })}>
        <Button {...args} size="sm">
          작은 버튼
        </Button>
        <Button {...args} size="md">
          중간 버튼
        </Button>
        <Button {...args} size="lg">
          큰 버튼
        </Button>
      </div>
    );
  },
  argTypes: {
    children: {
      control: false,
    },
    size: {
      control: false,
    },
  },
};

export const Disabled: StoryObj<typeof Button> = {
  render: (args) => {
    return (
      <div className={vstack({ gap: "16" })}>
        <Button {...args}>활성화 버튼</Button>
        <Button {...args} disabled>
          비활성화 버튼
        </Button>
      </div>
    );
  },
  argTypes: {
    children: {
      control: false,
    },
    disabled: {
      control: false,
    },
  },
};

export const SingleLine: StoryObj<typeof Button> = {
  args: {
    children: "전송",
    singleLine: true,
  },
  render: (args) => (
    <div className={hstack({ gap: "12", width: "20rem" })}>
      <textarea
        aria-label="메시지"
        placeholder="메시지를 입력하세요"
        className={css({ width: "100%", minWidth: "0" })}
      />
      <Button {...args} />
    </div>
  ),
};

export const FullWidth: StoryObj<typeof Button> = {
  render: (args) => {
    return (
      <div className={vstack({ gap: "16" })}>
        <div style={{ border: "2px dashed #ccc", width: "300px" }}>
          <Button {...args}>일반 버튼</Button>
        </div>
        <div style={{ border: "2px dashed #ccc", width: "300px" }}>
          <Button {...args} fullWidth>
            가득찬 버튼
          </Button>
        </div>
      </div>
    );
  },
  argTypes: {
    children: {
      control: false,
    },
    fullWidth: {
      control: false,
    },
  },
};

export const WithIcons: StoryObj<typeof Button> = {
  render: (args) => {
    return (
      <div className={vstack({ gap: "16" })}>
        <Button {...args}>
          <Icon name="star" size={args.size} />
          좌측 아이콘
        </Button>
        <Button {...args}>
          우측 아이콘
          <Icon name="search" size={args.size} />
        </Button>
        <Button {...args}>
          <Icon name="star" size={args.size} />
          양쪽 아이콘
          <Icon name="search" size={args.size} />
        </Button>
        <Button {...args} disabled>
          <Icon name="star" size={args.size} />
          양쪽 아이콘 비활성화
          <Icon name="search" size={args.size} />
        </Button>
      </div>
    );
  },
  argTypes: {
    children: {
      control: false,
    },
    disabled: {
      control: false,
    },
  },
};

export const Loading: StoryObj<typeof Button> = {
  args: {
    loading: true,
  },
  render: (args) => {
    return <Button {...args}>로딩 버튼</Button>;
  },
  argTypes: {
    children: {
      control: false,
    },
  },
};
