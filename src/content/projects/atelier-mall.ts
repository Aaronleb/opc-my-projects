import type { CaseStudyContent } from "./types";

export const atelierMallContent: CaseStudyContent = {
  slug: "atelier-mall",
  heroLayout: "mall-phones",
  introFacts: [
    { label: "我的角色", value: "全栈独立设计与交付" },
    { label: "交付形态", value: "微信小程序 + H5 + 运营后台" },
    { label: "后端架构", value: "Spring Boot 3.5 · MySQL · Redis" },
    { label: "前端栈", value: "uni-app (Vue 3) · Vue 3 Element Plus" },
  ],
  factsStrip: [
    { label: "基础商城能力域", value: "A01 – A21", note: "商品、SKU、订单履约、售后、礼赠、发票、会员积分、分销与装修" },
    { label: "客户运营能力域", value: "B01 – B06", note: "来源管理、动态画像、人工打标、会员档案、组合筛选与导出" },
    { label: "代码输出端", value: "2 端共用 1 套", note: "uni-app Vue 3 一套代码编译微信小程序与 H5，Pinia 管理状态" },
  ],
  problems: [
    {
      title: "只做“能下单”的商城，做不出品牌复购",
      body: "品牌方不缺一个模板小程序，缺的是能把线下品鉴会、企微社群、老客礼赠带来的用户识别出来、打上标签并持续运营的私域阵地。",
    },
    {
      title: "送酒送礼时，送礼人不知道地址、收礼人不想暴露隐私",
      body: "传统商城必须由下单人填收货地址，商务送酒或朋友送礼场景下双方都别扭，还需要一套不泄漏送礼人其他订单、余额与积分的独立流程。",
    },
    {
      title: "外部平台联动最怕“状态说不清”",
      body: "积分扣了券没发、企微标签同步失败但页面显示成功，都会直接引发客诉。资金积分和外部接口必须状态透明、可追踪、可重试。",
    },
  ],
  decisions: [
    {
      title: "礼赠流程改成“送礼人支付留祝福，收礼人自己填地址”",
      problem: "送礼人通常不知道收礼人的详细住址，同时收礼人也不应看到送礼人的账户余额、积分和历史订单。",
      options: "方案 A：下单页让送礼人手工填收礼人地址；方案 B：支付成功后生成单笔唯一分享卡片，收礼人点开后自行填址领取。",
      choice: "选方案 B。支付成功才允许分享，单笔链接唯一绑定订单；收礼人侧只暴露这一件礼物的信息，严格隔离送礼人账户数据；超期未领取自动取消并原路退款，同时加入酒类成年确认提示。",
      tradeoff: "比标准商城多出礼赠状态机、分享落地页、领取并发锁与超时退款任务，但换来礼赠业务真正可用且合规。",
    },
    {
      title: "积分兑券做成单事务闭环，限制兑换频次",
      problem: "积分商城最常见的线上事故是扣了积分没发券，或者用户并发点击无限刷券。",
      options: "先扣积分再异步发券（实现快但可能丢券）；或在同一数据库事务内完成扣积分、写流水、发券并校验限兑次数。",
      choice: "选单事务强一致：扣积分、流水入账、发券、限兑校验作为一个原子操作提交，任何一步失败整体回滚，会员积分一分不少。",
      tradeoff: "热门券秒杀时同一会员账户会有短暂行锁竞争，因此配合限兑次数与库存校验控制并发边界，避免超发。",
    },
    {
      title: "首次来源锁定 + 企微标签同步允许最终一致",
      problem: "用户可能扫多个渠道码反复进入小程序，来源若被后一次扫码覆盖就无法评估渠道效果；而微信接口有频控和抖动，同步偶尔会失败。",
      options: "每次扫码更新来源；或首次绑定后锁定来源。企微标签选择实时阻塞用户操作；或异步同步 + 状态查询 + 失败重试。",
      choice: "首次来源落库锁定（后续触点只记录不覆盖），来源可关联专属码与落地页；企微侧维护会员与外部联系人映射表，标签同步失败写入错误日志并提供后台一键重试与状态查询。",
      tradeoff: "企微标签同步不是毫秒级实时，存在秒级延迟；但在运营后台能看清每一条成功与失败记录，不会“假成功”。",
    },
  ],
  archLayers: [
    {
      title: "用户触点层",
      items: [
        { name: "微信小程序商城", tech: "uni-app Vue 3", detail: "品牌首页、分类与酒款详情、购物车、礼赠下单与领取、积分商城与签到，一套代码直接发布微信小程序。" },
        { name: "品牌 H5 商城", tech: "uni-app H5", detail: "同一套代码编译为 H5，用于分享链接、渠道落地页和海报扫码快速打开，降低非微信场景访问门槛。" },
        { name: "品牌运营后台", tech: "Vue 3 + Element Plus", detail: "后端菜单与权限驱动的管理后台，覆盖商品、订单、售后、会员画像、标签分群、券与营销日历配置。" },
      ],
    },
    {
      title: "业务服务层",
      items: [
        { name: "商城交易模块", tech: "A01–A21", detail: "SKU 与库存预警、结算下单、模拟支付通道、发货物流与改地址、售后退款、发票申请与礼赠订单全生命周期。" },
        { name: "客户运营模块", tech: "B01–B06", detail: "来源管理、动态画像问卷配置与标签映射、标签组与人工打标、会员档案组合筛选（同组任一/跨组全部/排除）与导出。" },
        { name: "积分与营销中心", tech: "事务保障", detail: "积分账户与流水、签到与任务奖励、积分商城与兑券事务回滚、营销日历 Excel 导入校验与执行快照。" },
      ],
    },
    {
      title: "集成与数据层",
      items: [
        { name: "企微联动服务", tech: "External Contact API", detail: "企微配置与授权状态查询、会员与外部联系人映射、标签同步任务、失败日志记录与手动重试。" },
        { name: "多租户数据底座", tech: "MySQL + Redis", detail: "基于 MyBatis-Plus 的多租户数据隔离，所有接口带 tenant-id；Redis 支撑缓存与并发控制。" },
      ],
    },
  ],
  archNote: "后端基于 Spring Boot 3.5 + Java 17 + MyBatis-Plus 独立仓库整理交付，脱离原模板目录结构；商城交易与私域运营共用同一套会员与标签档案模型。",
  segmentDemo: true,
  gallery: [
    {
      src: "/projects/atelier-mall/images/admin-showcase.webp",
      alt: "ATELIER 私域运营后台看板",
      caption: "私域运营看板：来源结构、画像完成率、标签分群规模与积分兑券事务流水（按真实模块重绘，数值为演示数据）。",
      width: 1600,
      height: 1000,
      wide: true,
      tag: "品牌后台演示",
    },
    {
      src: "/projects/atelier-mall/images/phone-home.webp",
      alt: "杯间酒里小程序首页",
      caption: "品牌小程序首页：云雾之湾主题 banner 与酒款精选流，保持高级酒类品牌视觉调性（实机验收截图）。",
      width: 780,
      height: 1688,
      portrait: true,
      tag: "真实界面截图",
    },
    {
      src: "/projects/atelier-mall/images/phone-detail.webp",
      alt: "酒款商品详情与评价页",
      caption: "商品详情页：价格促销对比、风味描述、规格选择与真实评价模块（页面中品牌图仅作功能演示用途）。",
      width: 780,
      height: 1688,
      portrait: true,
      tag: "真实界面截图",
    },
    {
      src: "/projects/atelier-mall/images/phone-gift.webp",
      alt: "杯间礼赠规则与流程说明页",
      caption: "礼赠专题页：清晰说明“支付后分享 → 好友填址直发”流程与双方隐私隔离规则，以及超期自动退款保障。",
      width: 780,
      height: 1688,
      portrait: true,
      tag: "真实界面截图",
    },
  ],
  deliverables: [
    { title: "三端完整代码仓库", detail: "整理后的独立仓库（server / app / admin），摆脱原开源模板冗余目录，可独立克隆、配置与构建。" },
    { title: "增量 SQL 与演示数据", detail: "底座表结构脚本 + 按文件名顺序执行的品牌商城增量表与种子数据脚本，并附带本地联调环境说明。" },
    { title: "UAT 测试文档与用例", detail: "覆盖 A/B/C 功能域的测试执行报告、详细测试文档与真机验收截图记录。" },
    { title: "部署与上线切换手册", detail: "部署脚本、上线切换 Runbook 与外部服务联调清单，方便客户或后续团队接手运维。" },
  ],
};
