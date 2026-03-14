import { useRef, useState, type FC } from "react";
import LayoutForm from "../layouts/LayoutForm";
import CustomInput from "../components/UI/CustomInput";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import type { IUserUpdate } from "../types";
import { avatarImg } from "../utils/img";

const Profile: FC = () => {
  const navigate = useNavigate();
  const inputRef = useRef<null | HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<null | File>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<IUserUpdate>({ mode: "onChange" });
  const submit = (data: IUserUpdate) => {
    if (data) {
      navigate("/");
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
              type="email"
              placeholder="Email"
              text="Ваш Email"
              error={errors.email}
              register={register("email")}
            />
            <CustomInput
              type="password"
              placeholder="Пароль"
              text="Ваш пароль"
              error={errors.password}
              register={register("password")}
            />
            <CustomInput
              type="text"
              placeholder="Имя"
              text="Ваше имя"
              error={errors.username}
              register={register("username")}
            />
            <div className="layoutForm__block-avatar">
              <label htmlFor="avatar" className="layoutForm__block-avatar_label">Изменить фото профиля</label>
              <input
                type="file"
                id="avatar"
                className="layoutForm__block-avatar_input"
                ref={inputRef}
              />
              <div className="layoutForm__block-avatar_preview">
                <img src={avatarImg} alt="" id="avatarPreview" />
              </div>
              <button className="layoutForm__block-avatar_btn">
                Удалить фото
              </button>
              <Link to="/" className="layoutForm__block-link">
                Вернуться на главную
              </Link>
            </div>
          </form>
        </div>
      </LayoutForm>
    </>
  );
};

export default Profile;
