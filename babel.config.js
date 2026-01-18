module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ["babel-preset-expo", { jsxImportSource: "nativewind" }],
      "nativewind/babel",
    ],
    plugins: [
      // Các plugin khác (ví dụ: nativewind/babel) nằm ở đây
      "react-native-reanimated/plugin", // <--- Thêm dòng này xuống cuối cùng
    ],
  };
};
