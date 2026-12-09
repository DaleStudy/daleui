import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, test, vi } from "vitest";
import { RadioGroup } from "./RadioGroup";

describe("RadioGroup", () => {
  test("라벨과 자식 요소들을 렌더링한다", () => {
    render(
      <RadioGroup name="test" label="Test Radio Group">
        <RadioGroup.Item value="option1">Option 1</RadioGroup.Item>
        <RadioGroup.Item value="option2">Option 2</RadioGroup.Item>
      </RadioGroup>,
    );

    expect(screen.getByText("Test Radio Group")).toBeInTheDocument();
    expect(screen.getByText("Option 1")).toBeInTheDocument();
    expect(screen.getByText("Option 2")).toBeInTheDocument();
  });

  test("활성 그룹에서 이름으로 라디오 선택지를 찾을 수 있다", () => {
    render(
      <RadioGroup name="test" label="Test Radio Group">
        <RadioGroup.Item value="option1">Option 1</RadioGroup.Item>
        <RadioGroup.Item value="option2">Option 2</RadioGroup.Item>
      </RadioGroup>,
    );

    const group = screen.getByRole("radiogroup", { name: "Test Radio Group" });
    expect(
      within(group).getByRole("radio", { name: "Option 1" }),
    ).toBeEnabled();
    expect(
      within(group).getByRole("radio", { name: "Option 2" }),
    ).toBeEnabled();
  });

  test("defaultValue가 제공되면 해당 값을 선택한다", () => {
    render(
      <RadioGroup name="test" label="Test Radio Group" defaultValue="option2">
        <RadioGroup.Item value="option1">Option 1</RadioGroup.Item>
        <RadioGroup.Item value="option2">Option 2</RadioGroup.Item>
      </RadioGroup>,
    );

    const option1 = screen.getByLabelText("Option 1");
    const option2 = screen.getByLabelText("Option 2");

    expect(option1).not.toBeChecked();
    expect(option2).toBeChecked();
  });

  test("defaultValue가 제공되지 않으면 아무것도 선택하지 않는다", () => {
    render(
      <RadioGroup name="test" label="Test Radio Group">
        <RadioGroup.Item value="option1">Option 1</RadioGroup.Item>
        <RadioGroup.Item value="option2">Option 2</RadioGroup.Item>
      </RadioGroup>,
    );

    const option1 = screen.getByLabelText("Option 1");
    const option2 = screen.getByLabelText("Option 2");

    expect(option1).not.toBeChecked();
    expect(option2).not.toBeChecked();
  });

  test("value가 defaultValue보다 우선한다", () => {
    render(
      <RadioGroup
        name="test"
        label="Test Radio Group"
        defaultValue="option1"
        value="option2"
      >
        <RadioGroup.Item value="option1">Option 1</RadioGroup.Item>
        <RadioGroup.Item value="option2">Option 2</RadioGroup.Item>
      </RadioGroup>,
    );

    const option1 = screen.getByLabelText("Option 1");
    const option2 = screen.getByLabelText("Option 2");

    expect(option1).not.toBeChecked();
    expect(option2).toBeChecked();
  });

  test("disabled가 true일 때 모든 라디오를 비활성화한다", () => {
    render(
      <RadioGroup name="test" label="Test Radio Group" disabled>
        <RadioGroup.Item value="option1">Option 1</RadioGroup.Item>
        <RadioGroup.Item value="option2">Option 2</RadioGroup.Item>
      </RadioGroup>,
    );

    const group = screen.getByRole("radiogroup", { name: "Test Radio Group" });
    expect(group).toHaveAttribute("aria-disabled", "true");
    expect(
      within(group).getByRole("radio", { name: "Option 1" }),
    ).toBeDisabled();
    expect(
      within(group).getByRole("radio", { name: "Option 2" }),
    ).toBeDisabled();
  });

  test("그룹 disabled가 하위 RadioGroup.Item의 disabled 스타일을 적용한다", () => {
    render(
      <RadioGroup
        name="test"
        label="Test Radio Group"
        disabled
        defaultValue="option1"
      >
        <RadioGroup.Item value="option1">Option 1</RadioGroup.Item>
        <RadioGroup.Item value="option2">Option 2</RadioGroup.Item>
      </RadioGroup>,
    );

    const option1 = screen.getByLabelText("Option 1");
    const option2 = screen.getByLabelText("Option 2");

    // 모든 라디오가 disabled 상태
    expect(option1).toBeDisabled();
    expect(option2).toBeDisabled();

    // disabled 스타일이 적용되었는지 확인 (회색 스타일)
    const option1Circle = screen.getAllByRole("presentation", {
      hidden: true,
    })[0];
    expect(option1Circle).toHaveClass("bd-c_fg.neutral.disabled!");
  });

  test("그룹 disabled와 개별 disabled가 모두 적용된다", () => {
    render(
      <RadioGroup name="test" label="Test Radio Group" disabled>
        <RadioGroup.Item value="option1" disabled>
          Option 1
        </RadioGroup.Item>
        <RadioGroup.Item value="option2">Option 2</RadioGroup.Item>
      </RadioGroup>,
    );

    const option1 = screen.getByLabelText("Option 1");
    const option2 = screen.getByLabelText("Option 2");

    // 둘 다 disabled
    expect(option1).toBeDisabled();
    expect(option2).toBeDisabled();
  });

  test("라디오 선택 시 onChange를 호출한다", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <RadioGroup name="test" label="Test Radio Group" onChange={onChange}>
        <RadioGroup.Item value="option1">Option 1</RadioGroup.Item>
        <RadioGroup.Item value="option2">Option 2</RadioGroup.Item>
      </RadioGroup>,
    );

    const option1 = screen.getByLabelText("Option 1");

    await user.click(option1);
    expect(onChange).toHaveBeenCalledWith("option1");
  });

  test("제어 모드에서 정상적으로 동작한다", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    const ControlledRadioTest = () => {
      const [selectedValue, setSelectedValue] = useState("option1");

      return (
        <RadioGroup
          name="test"
          label="Test Radio Group"
          value={selectedValue}
          onChange={(value) => {
            onChange(value);
            setSelectedValue(value);
          }}
        >
          <RadioGroup.Item value="option1">Option 1</RadioGroup.Item>
          <RadioGroup.Item value="option2">Option 2</RadioGroup.Item>
        </RadioGroup>
      );
    };

    render(<ControlledRadioTest />);

    const option1 = screen.getByLabelText("Option 1");
    const option2 = screen.getByLabelText("Option 2");

    expect(option1).toBeChecked();
    expect(option2).not.toBeChecked();

    await user.click(option2);
    expect(onChange).toHaveBeenCalledWith("option2");
    expect(option1).not.toBeChecked();
    expect(option2).toBeChecked();
  });
});

describe("RadioGroup.Item", () => {
  test("RadioGroup 없이 사용하면 에러를 던진다", () => {
    const renderItemAlone = () => {
      render(<RadioGroup.Item value="option1">Option 1</RadioGroup.Item>);
    };

    expect(renderItemAlone).toThrow();
  });

  test("다른 값들을 선택할 수 있다", async () => {
    const user = userEvent.setup();

    render(
      <RadioGroup name="test" label="Test Radio Group">
        <RadioGroup.Item value="option1">Option 1</RadioGroup.Item>
        <RadioGroup.Item value="option2">Option 2</RadioGroup.Item>
      </RadioGroup>,
    );

    const option1 = screen.getByLabelText("Option 1");
    const option2 = screen.getByLabelText("Option 2");

    await user.click(option1);
    expect(option1).toBeChecked();
    expect(option2).not.toBeChecked();

    await user.click(option2);
    expect(option1).not.toBeChecked();
    expect(option2).toBeChecked();
  });

  test.each([
    ["Option 1", false],
    ["Option 2", true],
  ] as const)(
    "%s의 disabled 속성을 %s로 올바르게 적용한다",
    (optionName, isDisabled) => {
      render(
        <RadioGroup name="test" label="Test Radio Group">
          <RadioGroup.Item value="option1">Option 1</RadioGroup.Item>
          <RadioGroup.Item value="option2" disabled>
            Option 2
          </RadioGroup.Item>
        </RadioGroup>,
      );

      const option = screen.getByLabelText(optionName);

      if (isDisabled) {
        expect(option).toBeDisabled();
      } else {
        expect(option).not.toBeDisabled();
      }
    },
  );

  test.each([
    ["neutral", "bd-c_slate.9"],
    ["brand", "bd-c_slate.9"],
  ] as const)("%s 톤을 올바르게 렌더링한다", (tone, className) => {
    render(
      <RadioGroup name="test" label="Test Radio Group" tone={tone}>
        <RadioGroup.Item value="option1">Option 1</RadioGroup.Item>
      </RadioGroup>,
    );

    const indicator = screen.getByRole("presentation", { hidden: true });
    expect(indicator).toBeInTheDocument();

    // 모든 tone에서 일반 상태에는 slate.9 사용
    expect(indicator).toHaveClass(className);
  });
});

describe("RadioGroup hint", () => {
  test("hint가 제공되면 라벨 옆에 보조 텍스트가 렌더링된다", () => {
    render(
      <RadioGroup name="test" label="Test Radio Group" hint="(옵션 선택)">
        <RadioGroup.Item value="option1">Option 1</RadioGroup.Item>
      </RadioGroup>,
    );

    expect(screen.getByText("(옵션 선택)")).toBeInTheDocument();
  });

  test("hint가 없으면 보조 텍스트가 렌더링되지 않는다", () => {
    render(
      <RadioGroup name="test" label="Test Radio Group">
        <RadioGroup.Item value="option1">Option 1</RadioGroup.Item>
      </RadioGroup>,
    );

    expect(screen.queryByText("(옵션 선택)")).not.toBeInTheDocument();
  });

  test("hint와 required가 함께 렌더링된다", () => {
    render(
      <RadioGroup
        name="test"
        label="Test Radio Group"
        hint="(옵션 선택)"
        required
      >
        <RadioGroup.Item value="option1">Option 1</RadioGroup.Item>
      </RadioGroup>,
    );

    expect(screen.getByText("(옵션 선택)")).toBeInTheDocument();
    expect(
      screen.getByTestId("radiogroup-required-indicator"),
    ).toBeInTheDocument();
  });
});

describe("RadioGroup invalid", () => {
  test("invalid prop이 없을 때 aria-invalid='false'", () => {
    render(
      <RadioGroup name="test" label="Test Radio Group">
        <RadioGroup.Item value="option1">Option 1</RadioGroup.Item>
      </RadioGroup>,
    );

    const radio = screen.getByLabelText("Option 1");
    expect(radio).toHaveAttribute("aria-invalid", "false");
  });

  test("invalid={true}일 때 aria-invalid='true'", () => {
    render(
      <RadioGroup name="test" label="Test Radio Group" invalid>
        <RadioGroup.Item value="option1">Option 1</RadioGroup.Item>
      </RadioGroup>,
    );

    const radio = screen.getByLabelText("Option 1");
    expect(radio).toHaveAttribute("aria-invalid", "true");
  });

  test("invalid={false}일 때 aria-invalid='false'", () => {
    render(
      <RadioGroup name="test" label="Test Radio Group" invalid={false}>
        <RadioGroup.Item value="option1">Option 1</RadioGroup.Item>
      </RadioGroup>,
    );

    const radio = screen.getByLabelText("Option 1");
    expect(radio).toHaveAttribute("aria-invalid", "false");
  });

  test("invalid와 disabled를 함께 사용할 수 있다", () => {
    render(
      <RadioGroup name="test" label="Test Radio Group" invalid disabled>
        <RadioGroup.Item value="option1">Option 1</RadioGroup.Item>
      </RadioGroup>,
    );

    const radio = screen.getByLabelText("Option 1");
    expect(radio).toHaveAttribute("aria-invalid", "true");
    expect(radio).toBeDisabled();
  });

  test("invalid 상태에서도 선택 기능이 정상 동작한다", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <RadioGroup
        name="test"
        label="Test Radio Group"
        invalid
        onChange={onChange}
      >
        <RadioGroup.Item value="option1">Option 1</RadioGroup.Item>
        <RadioGroup.Item value="option2">Option 2</RadioGroup.Item>
      </RadioGroup>,
    );

    const option1 = screen.getByLabelText("Option 1");
    await user.click(option1);

    expect(onChange).toHaveBeenCalledWith("option1");
    expect(option1).toBeChecked();
  });

  test("invalid 상태일 때 danger 색상 스타일이 적용된다", () => {
    render(
      <RadioGroup name="test" label="Test Radio Group" invalid>
        <RadioGroup.Item value="option1">Option 1</RadioGroup.Item>
      </RadioGroup>,
    );

    const circle = screen.getByRole("presentation", { hidden: true });
    expect(circle).toHaveClass("bd-c_fg.danger!");
  });
});

describe("RadioGroup required", () => {
  test("required={true}이면 필수 표시(*)가 렌더링된다", () => {
    render(
      <RadioGroup name="test" label="Test Radio Group" required>
        <RadioGroup.Item value="option1">Option 1</RadioGroup.Item>
      </RadioGroup>,
    );

    const indicator = screen.getByTestId("radiogroup-required-indicator");
    expect(indicator).toBeInTheDocument();
    expect(indicator).toHaveTextContent("*");
  });

  test("required={false}이면 필수 표시가 없다", () => {
    render(
      <RadioGroup name="test" label="Test Radio Group" required={false}>
        <RadioGroup.Item value="option1">Option 1</RadioGroup.Item>
      </RadioGroup>,
    );

    expect(
      screen.queryByTestId("radiogroup-required-indicator"),
    ).not.toBeInTheDocument();
  });

  test("required prop이 없으면 필수 표시가 없다", () => {
    render(
      <RadioGroup name="test" label="Test Radio Group">
        <RadioGroup.Item value="option1">Option 1</RadioGroup.Item>
      </RadioGroup>,
    );

    expect(
      screen.queryByTestId("radiogroup-required-indicator"),
    ).not.toBeInTheDocument();
  });

  test("required와 disabled가 함께 있으면 비활성화 색상이 적용된다", () => {
    render(
      <RadioGroup name="test" label="Test Radio Group" required disabled>
        <RadioGroup.Item value="option1">Option 1</RadioGroup.Item>
      </RadioGroup>,
    );

    const indicator = screen.getByTestId("radiogroup-required-indicator");
    expect(indicator).toHaveClass("c_fg.neutral.disabled");
  });

  test("required만 있으면 danger 색상이 적용된다", () => {
    render(
      <RadioGroup name="test" label="Test Radio Group" required>
        <RadioGroup.Item value="option1">Option 1</RadioGroup.Item>
      </RadioGroup>,
    );

    const indicator = screen.getByTestId("radiogroup-required-indicator");
    expect(indicator).toHaveClass("c_fg.danger");
  });

  test("required prop이 없을 때 aria-required='false'", () => {
    render(
      <RadioGroup name="test" label="Test Radio Group">
        <RadioGroup.Item value="option1">Option 1</RadioGroup.Item>
      </RadioGroup>,
    );

    const radio = screen.getByLabelText("Option 1");
    expect(radio).toHaveAttribute("aria-required", "false");
  });

  test("required={true}일 때 aria-required='true'", () => {
    render(
      <RadioGroup name="test" label="Test Radio Group" required>
        <RadioGroup.Item value="option1">Option 1</RadioGroup.Item>
      </RadioGroup>,
    );

    const radio = screen.getByLabelText("Option 1");
    expect(radio).toHaveAttribute("aria-required", "true");
  });

  test("required={false}일 때 aria-required='false'", () => {
    render(
      <RadioGroup name="test" label="Test Radio Group" required={false}>
        <RadioGroup.Item value="option1">Option 1</RadioGroup.Item>
      </RadioGroup>,
    );

    const radio = screen.getByLabelText("Option 1");
    expect(radio).toHaveAttribute("aria-required", "false");
  });
});

describe("RadioGroup helperText", () => {
  test("helperText가 있으면 하단에 표시하고 aria-describedby로 연결한다", () => {
    render(
      <RadioGroup
        name="test"
        label="Test Radio Group"
        helperText="필수 값을 선택해주세요."
      >
        <RadioGroup.Item value="option1">Option 1</RadioGroup.Item>
      </RadioGroup>,
    );
    const help = screen.getByText("필수 값을 선택해주세요.");
    expect(help).toBeInTheDocument();
    const group = screen.getByRole("radiogroup");
    expect(group).toHaveAccessibleDescription("필수 값을 선택해주세요.");
  });
});

describe("RadioGroup readOnly", () => {
  test("readOnly이면 그룹 루트에 aria-readonly가 설정되고 선택이 차단된다", async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(
      <RadioGroup name="f" label="과일" readOnly onChange={handleChange}>
        <RadioGroup.Item value="a">사과</RadioGroup.Item>
        <RadioGroup.Item value="b">바나나</RadioGroup.Item>
      </RadioGroup>,
    );
    const group = screen.getByRole("radiogroup");
    expect(group).toHaveAttribute("aria-readonly", "true");
    await user.click(screen.getByText("사과"));
    expect(handleChange).not.toHaveBeenCalled();
  });
});
