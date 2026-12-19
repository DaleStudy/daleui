import type { HTMLAttributes, ReactElement, Ref } from "react";
import { css, cva, cx } from "../../../styled-system/css";
import { visuallyHidden } from "../../../styled-system/patterns";
import type { ButtonProps } from "../Button/Button";
import type { TextInputProps } from "../TextInput/TextInput";
import type { CheckboxProps } from "../Checkbox/Checkbox";
import type { RadioGroupProps } from "../RadioGroup/RadioGroup";

type LabelTone = "danger" | "neutral";

// Label태그와 연결 가능한 요소들
export type LabelFormChild =
  | ReactElement<ButtonProps>
  | ReactElement<CheckboxProps>
  | ReactElement<RadioGroupProps>
  | ReactElement<TextInputProps>;

export interface LabelProps extends HTMLAttributes<HTMLLabelElement> {
  /** 연결할 폼 자식 요소 */
  children?: LabelFormChild;
  /** 라벨 문구 */
  labelText: string;
  /** 색조 */
  tone?: LabelTone;
  /** 비활성화 여부 */
  disabled?: boolean;
  /** 필수 항목 별표 표시 여부 */
  required?: boolean;
  /** 연결된 컨트롤이 필수 상태를 제공하면 false로 설정합니다. 기본값은 true입니다. */
  announceRequired?: boolean;
  /** 연결 대상 요소 id */
  htmlFor?: string;
  /** 요소 참조 */
  ref?: Ref<HTMLLabelElement>;
}

/**
 * 라벨(Label)은 입력 요소(TextInput, Select, Checkbox 등)에 이름을 부여해 사용자가 해당 필드의 목적을 명확하게 이해하도록 돕는 텍스트 컴포넌트입니다.
 *
 * 입력 요소 없이 단독으로 사용할 수도 있고, `children`으로 입력 요소를 전달하여 라벨과 연결할 수도 있습니다.
 *
 * `htmlFor` 속성을 사용하면 라벨 외부에 있는 입력 요소와도 연결할 수 있습니다.
 *
 * ### 접근성(Accessibility) 안내
 * - 이 컴포넌트는 `<label>` 태그를 사용하여 시맨틱하게 구현되어 있습니다.
 * - `required`이면 별표를 표시합니다. 연결된 컨트롤이 필수 상태를 제공하면 `announceRequired={false}`로 라벨의 "(필수)" 문구를 생략합니다.
 * - `disabled` 상태에서도 `required` 별표는 표시되지만, 비활성화 색상으로 변경됩니다.
 * - `htmlFor` 또는 `children`으로 입력 요소를 연결하면, 라벨 클릭 시 해당 입력 요소로 포커스가 이동합니다.
 */
export function Label({
  ref,
  children,
  labelText,
  tone = "neutral",
  required = false,
  announceRequired = true,
  disabled = false,
  className,
  ...rest
}: LabelProps) {
  return (
    <label
      ref={ref}
      className={cx(
        styles({
          tone: disabled ? undefined : tone,
          disabled,
        }),
        className,
      )}
      {...rest}
    >
      <span className={css({ textStyle: "label.md.strong" })}>{labelText}</span>
      {required && (
        <>
          <span
            aria-hidden="true"
            className={css({
              color: disabled ? "fg.neutral.disabled" : "fg.danger",
            })}
          >
            {" "}
            *
          </span>
          {announceRequired && (
            <span className={visuallyHidden()}> (필수)</span>
          )}
        </>
      )}
      {children && <div className={css({ marginTop: "8" })}>{children}</div>}
    </label>
  );
}

const styles = cva({
  variants: {
    tone: {
      danger: {
        color: "fg.danger",
      },
      neutral: {
        color: "fg.neutral",
      },
    },
    disabled: {
      true: {
        color: "fg.neutral.disabled",
      },
      false: {},
    },
  },
});
