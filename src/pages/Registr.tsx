import { useState, type FC } from "react";
import LayoutForm from "../layouts/LayoutForm";
import { Link, useNavigate } from "react-router-dom";
import CustomBtn from "../components/UI/CustomBtn";
import CustomInput from "../components/UI/CustomInput";
import { useForm } from "react-hook-form";
import type { IRegistr } from "../types";
import { registerUser } from "../api/common";
import { errorResponce } from "../utils/errorResponce";
const Registr: FC = () => {
  const navigate = useNavigate();
  const [errorText, setErrorText] = useState<string[]>([]);
  const { mutateAsync } = registerUser();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<IRegistr>({ mode: "onChange" });
  const password = watch("password");
  const handleRegistration = async (data: IRegistr) => {
    try {
      await mutateAsync(data);
      setErrorText([]);
      navigate("/login");
    } catch (error) {
      console.error(error.response);
      const err = errorResponce(error);

      setErrorText(err);
    }
  };
  return (
    <>
      <LayoutForm>
        <div className="layoutForm__block">
          <h2 className="layoutForm__block-title">Регистрация</h2>
          <form
            className="layoutForm__block-form"
            onSubmit={handleSubmit(handleRegistration)}
          >
            <CustomInput
              type="text"
              placeholder="Имя"
              text="Ваше имя"
              error={errors.username}
              register={register("username", {
                required: "Поле обязательно для заполнения",
                minLength: {
                  value: 6,
                  message: "Минимум 6 символов",
                },
              })}
            />
            <CustomInput
              type="email"
              placeholder="Почта"
              text="Ваша почта"
              error={errors.email}
              register={register("email", {
                required: "Поле обязательно для заполнения",
                minLength: {
                  value: 8,
                  message: "Минимум 8 символов",
                },
              })}
            />
            <CustomInput
              type="password"
              placeholder="Пароль"
              text="Ваш пароль"
              error={errors.password}
              register={register("password", {
                required: "Поле обязательно для заполнения",
                minLength: {
                  value: 8,
                  message: "Минимум 8 символов",
                },
              })}
            />
            <CustomInput
              type="password"
              placeholder="Повторите пароль"
              text="Повторите пароль"
              error={errors.password2}
              register={register("password2", {
                required: "Поле обязательно для заполнения",
                validate: (value) => value == password || "Пароли не совпадают",
                minLength: {
                  value: 8,
                  message: "Минимум 8 символов",
                },
              })}
            />
            <CustomBtn
              text="Зарегистрироваться"
              width={248}
              height={60}
              center
            />
          </form>

          {!!errorText.length && (
            <>
              <div className="layoutForm__block-error">
                {errorText?.map((item, i) => (
                  <p className="layoutForm__block-error_text" key={i}>
                    {item}
                  </p>
                ))}
              </div>
            </>
          )}

          <div className="layoutForm__block-info">
            <p className="layoutForm__block-info_quest">Есть акканут?</p>
            <Link to="/login" className="layoutForm__block-info_link">
              Войти
            </Link>
          </div>
        </div>
      </LayoutForm>
    </>
  );
};

export default Registr;
