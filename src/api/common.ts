import { http } from "@/utils/http";

/** 获取登录图片验证码  */
export const captchaCaptchaByImg = (data: {
  width: number;
  height: number;
}) => {
  return http.request<{ img: string; id: string }>(
    "get",
    "/api/auth/captcha/img",
    {
      data
    }
  );
};
