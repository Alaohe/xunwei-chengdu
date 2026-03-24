## Brief overview

  优先使用国内镜像源加速依赖安装，适用于中国大陆网络环境。

## npm 镜像配置

- 执行 `npm install` 前，优先设置国内镜像源：

    ```bash
    npm config set registry https://registry.npmmirror.com
    ```

- 或在命令中临时指定：

    ```bash
    npm install --registry=https://registry.npmmirror.com
    ```

## 其他镜像源

- pip（Python）：

    ```bash
    pip config set global.index-url https://pypi.tuna.tsinghua.edu.cn/simple
    ```

- yarn：

    ```bash
    yarn config set registry https://registry.npmmirror.com
    ```

- pnpm：

    ```bash
    pnpm config set registry https://registry.npmmirror.com
    ```

## 常用国内镜像地址

- npm 淘宝镜像：<https://registry.npmmirror.com>
- 清华大学镜像：<https://mirrors.tuna.tsinghua.edu.cn>
- 阿里云镜像：<https://mirrors.aliyun.com>
