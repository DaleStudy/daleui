import { Switch as ArkSwitch } from "@ark-ui/react/switch";
import React from "react";
import { cva } from "../../../styled-system/css";

export type SwitchSize = "sm" | "md" | "lg";

export interface SwitchProps {
  /** 사이즈 */
  size?: SwitchSize;
  /** 제어 모드 체크 여부 */
  checked?: boolean;
  /** 비제어 모드 초기 체크 여부 */
  defaultChecked?: boolean;
  /** 비활성화 여부 */
  disabled?: boolean;
  /** 읽기 전용 여부 */
  readOnly?: boolean;
  /** 체크 상태 변경 핸들러 */
  onChange?: (checked: boolean) => void;
  /** 라벨 내용 */
  label?: string;
  /** 폼 name */
  name?: string;
  /** 입력 요소 참조 */
  ref?: React.Ref<HTMLInputElement>;
  /** label 없이 사용할 때 스크린 리더용 접근 가능한 이름 */
  "aria-label"?: string;
  /** label 없이 사용할 때 외부 요소로 접근 가능한 이름을 지정 */
  "aria-labelledby"?: string;
}

/**
 * 스위치(Switch)는 On/Off 두 가지 상태를 즉시 전환할 수 있는 컴포넌트입니다.
 * 별도의 저장이나 확인 절차 없이 선택 즉시 설정이 반영되는 항목에 사용합니다.
 *
 */
export const Switch = ({
  ref,
  size = "md",
  checked,
  defaultChecked,
  disabled,
  readOnly,
  onChange,
  label,
  name,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
}: SwitchProps) => {
  return (
    <ArkSwitch.Root
      checked={checked}
      defaultChecked={defaultChecked}
      disabled={disabled}
      readOnly={readOnly}
      onCheckedChange={(details) => onChange?.(details.checked)}
      name={checked === undefined ? name : undefined}
      className={rootStyles({ disabled, readOnly })}
    >
      <ArkSwitch.Control
        className={controlStyles({ size, disabled, readOnly })}
      >
        <ArkSwitch.Thumb className={thumbStyles({ size })} />
      </ArkSwitch.Control>
      {label && (
        <ArkSwitch.Label className={labelStyles({ disabled })}>
          {label}
        </ArkSwitch.Label>
      )}
      <ArkSwitch.HiddenInput
        ref={ref}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledby}
      />
      {checked !== undefined && name && (
        <input type="checkbox" hidden name={name} checked={checked} />
      )}
    </ArkSwitch.Root>
  );
};

const rootStyles = cva({
  base: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8",
    cursor: "pointer",
  },
  variants: {
    disabled: {
      true: {
        cursor: "not-allowed",
      },
    },
    readOnly: {
      true: {
        cursor: "default",
      },
    },
  },
});

const controlStyles = cva({
  base: {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    flexShrink: 0,
    borderRadius: "full",
    backgroundColor: "bgSolid.neutral",
    transition: "background-color 0.2s",

    _hover: {
      backgroundColor: "bgSolid.neutral.hover",
    },
    _active: {
      backgroundColor: "bgSolid.neutral.active",
    },
    _checked: {
      backgroundColor: "bgSolid.brand",
      _hover: {
        backgroundColor: "bgSolid.brand.hover",
      },
      _active: {
        backgroundColor: "bgSolid.brand.active",
      },
    },
    _focusVisible: {
      outline: "solid",
      outlineWidth: "lg",
      outlineOffset: "2",
      outlineColor: "border.brand.focus",
    },
  },
  variants: {
    size: {
      sm: {
        width: "10",
        height: "6",
        padding: "4",
      },
      md: {
        width: "52px", // @TODO: 52px로 고정되어 있는 이유 확인 필요
        height: "8",
        padding: "6px", // @TODO: 6px로 고정되어 있는 이유 확인 필요
      },
      lg: {
        width: "16",
        height: "10",
        padding: "8",
      },
    },
    disabled: {
      true: {
        opacity: 0.6,
        backgroundColor: "bgSolid.neutral.disabled!",
        _hover: {
          backgroundColor: "bgSolid.neutral.disabled!",
        },
        _active: {
          backgroundColor: "bgSolid.neutral.disabled!",
        },
        _checked: {
          backgroundColor: "bgSolid.neutral.disabled!",
          _hover: {
            backgroundColor: "bgSolid.neutral.disabled!",
          },
        },
      },
    },
    readOnly: {
      true: {
        _hover: {
          backgroundColor: "bgSolid.neutral",
        },
        _active: {
          backgroundColor: "bgSolid.neutral",
        },
        _checked: {
          _hover: {
            backgroundColor: "bgSolid.brand",
          },
          _active: {
            backgroundColor: "bgSolid.brand",
          },
        },
      },
    },
  },
});

const thumbStyles = cva({
  base: {
    display: "block",
    borderRadius: "full",
    backgroundColor: "appBg", //@TODO: disabled일때 컬러
    filter: "drop-shadow(0 1px 2px rgba(0, 0, 0, 0.15))",
    flexShrink: 0,
    transition: "transform 0.2s",
  },
  variants: {
    size: {
      sm: {
        width: "4",
        height: "4",
        _checked: {
          transform: "translateX(16px)",
        },
      },
      md: {
        width: "5",
        height: "5",
        _checked: {
          transform: "translateX(20px)",
        },
      },
      lg: {
        width: "6",
        height: "6",
        _checked: {
          transform: "translateX(24px)",
        },
      },
    },
  },
});

const labelStyles = cva({
  base: {
    textStyle: "label.md.strong",
  },
  variants: {
    disabled: {
      true: {
        color: "fg.neutral.disabled",
      },
    },
  },
});
