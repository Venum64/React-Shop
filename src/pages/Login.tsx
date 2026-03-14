import { useState, type FC } from "react";
import LayoutForm from "../layouts/LayoutForm";
import CustomBtn from "../components/UI/CustomBtn";
import CustomInput from "../components/UI/CustomInput";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import type { ILogin } from "../types";
import { loginUser } from "../api/common";
import { errorResponce } from "../utils/errorResponce";

const Login: FC = () => {
  const navigate = useNavigate();
  const { mutateAsync } = loginUser();
  const [errorText, setErrorText] = useState<string[]>([]);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ILogin>({ mode: "onChange" });
  const submit = async (data: ILogin) => {
    console.log(data);
    try {
      await mutateAsync(data);
      setErrorText([])
      navigate('/')
    } catch (error) {
      const err = errorResponce(error, "login");
      setErrorText(err);
    }
  };

  return (
    <>
      <LayoutForm>
        <div className="layoutForm__block">
          <h2 className="layoutForm__block-title">Вход</h2>
          <form
            className="layoutForm__block-form"
            onSubmit={handleSubmit(submit)}
          >
            <CustomInput
              type="text"
              placeholder="Логин"
              text="Ваш логин"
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
            <CustomBtn text="Вход" width={248} height={60} center />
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
            <p className="layoutForm__block-info_quest">Нет акканута?</p>
            <Link to="/registration" className="layoutForm__block-info_link">
              Зарегистрироваться
            </Link>
          </div>
        </div>
      </LayoutForm>
    </>
  );
};

export default Login;
