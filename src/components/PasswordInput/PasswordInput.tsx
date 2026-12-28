import {
  type ComponentPropsWithoutRef,
  type Ref,
  useId,
  useState,
} from "react";
import { css, cva, cx } from "../../../styled-system/css";
import type { FieldProps } from "../shared/types";
import { HelperText } from "../shared/HelperText";
import { useField } from "../shared/useField";
import { Icon } from "../Icon/Icon";
import { Label } from "../Label/Label";

export interface PasswordInputProps
  extends
    Omit<
      ComponentPropsWithoutRef<"input">,
      | "size"
      | "type"
      | "value"
      | "defaultValue"
      | "onChange"
      | "disabled"
      | "required"
      | "readOnly"
    >,
    FieldProps {
  /** 플레이스홀더 */
  placeholder?: string;
  /** 제어 모드 입력 값 */
  value?: string;
  /** 비제어 모드 초기 입력값 */
  defaultValue?: string;
  /** 변경 이벤트 핸들러 */
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  /** 입력 요소 참조 */
  ref?: Ref<HTMLInputElement>;
}

/**
 * 패스워드 인풋은 로그인이나 계정 인증 과정에서 사용자의 비밀번호를 안전하게 입력하도록 지원하는 보안 입력 필드입니다.
 *
 * - 토글 버튼은 키보드 및 스크린 리더를 지원합니다.
 */
export function PasswordInput({
  invalid = false,
  required = false,
  disabled = false,
  readOnly = false,
  placeholder = "패스워드를 입력해주세요.",
  value,
  defaultValue,
  onChange,
  ref,
  label,
  helperText,
  errorMessage,
  id: idProp,
  "aria-describedby": ariaDescribedByProp,
  className,
  ...rest
}: PasswordInputProps) {
  const [isVisible, setIsVisible] = useState(false);
  const reactId = useId();
  const inputId = idProp ?? reactId;
  const {
    fieldProps,
    helpTextProps,
    bottomText,
    showBottomText,
    isReadOnly,
    isDisabled,
  } = useField({
    helperText,
    errorMessage,
    invalid,
    disabled,
    readOnly,
    required,
    externalAriaDescribedBy: ariaDescribedByProp,
  });

  const toggleVisibility = () => {
    setIsVisible((prev) => !prev);
  };

  return (
    <div className={css({ width: "100%" })}>
      {label && (
        <div className={css({ marginBottom: "8" })}>
          <Label
            labelText={label}
            htmlFor={inputId}
            required={required}
            announceRequired={false}
            disabled={isDisabled}
          />
        </div>
      )}
      <div
        className={cx(
          inputContainerStyles({
            state: invalid ? "error" : undefined,
          }),
          className,
        )}
        data-readonly={isReadOnly ? "" : undefined}
      >
        <input
          id={inputId}
          ref={ref}
          type={isVisible ? "text" : "password"}
          placeholder={placeholder}
          disabled={isDisabled}
          readOnly={isReadOnly}
          className={inputStyles()}
          value={value}
          defaultValue={defaultValue}
          onChange={onChange}
          {...rest}
          {...fieldProps}
        />
        <button
          type="button"
          onClick={toggleVisibility}
          disabled={isDisabled || isReadOnly}
          className={iconButtonStyles({ disabled: isDisabled || isReadOnly })}
          aria-pressed={isVisible}
          aria-label={isVisible ? "패스워드 숨기기" : "패스워드 보기"}
        >
          <Icon name={isVisible ? "eye" : "eyeOff"} size="md" tone="neutral" />
        </button>
      </div>
      {showBottomText && (
        <HelperText {...helpTextProps} disabled={isDisabled}>
          {bottomText}
        </HelperText>
      )}
    </div>
  );
}

const inputContainerStyles = cva({
  base: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    width: "100%",
    height: "12",
    paddingX: "12",
    gap: "8",
    borderWidth: "md",
    borderStyle: "solid",
    borderRadius: "sm",
    backgroundColor: "appBg",
    borderColor: "border.neutral",
    "&:hover": {
      borderColor: "border.neutral.hover",
    },
    "&:active": {
      borderColor: "border.neutral.active",
    },
    "&:has(> input:focus-visible)": {
      layerStyle: "focusRing",
      borderColor: "border.neutral",
      outlineColor: "border.brand.focus",
    },
    "&:has(input:disabled)": {
      cursor: "not-allowed",
      backgroundColor: "bg.neutral.disabled",
      borderColor: "border.neutral.disabled",
      borderTopWidth: "md",
      borderTopColor: "border.neutral.disabled",
      color: "fg.neutral.disabled",
    },
    "&[data-readonly]": {
      cursor: "default",
      "& input": { cursor: "default" },
      "&:hover": { borderColor: "border.neutral" },
      "&:active": { borderColor: "border.neutral" },
    },
  },
  variants: {
    state: {
      error: {
        borderColor: "border.danger",
        "&:has(> input:focus-visible)": {
          borderColor: "border.danger",
        },
        "&:hover": {
          borderColor: "border.danger",
        },
        "&:active": {
          borderColor: "border.danger",
        },
      },
    },
  },
});

const inputStyles = cva({
  base: {
    flex: "1",
    minWidth: 0,
    border: "none",
    outline: "none",
    color: "fg.neutral",
    fontSize: "md",
    fontWeight: "medium",
    lineHeight: "tight",
    letterSpacing: "balanced",

    "&::placeholder": {
      color: "fg.neutral.placeholder",
    },
    "&:disabled": {
      cursor: "not-allowed",
      color: "fg.neutral.disabled",
      "&::placeholder": {
        color: "fg.neutral.disabled",
      },
    },
  },
});

const iconButtonStyles = cva({
  base: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    _focusVisible: {
      layerStyle: "focusRing",
      outlineColor: "border.brand.focus",
    },
    "&:hover": {
      backgroundColor: "bg.neutral.hover",
    },
    "&:active": {
      backgroundColor: "bg.neutral.active",
    },
  },
  variants: {
    disabled: {
      true: {
        cursor: "not-allowed",
        "&:hover": {
          backgroundColor: "transparent",
        },
      },
    },
  },
});
