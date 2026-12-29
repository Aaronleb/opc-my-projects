#!/usr/bin/env python3
"""Render clean demo-data boards and OG cards with Playwright. No credentials used."""

import pathlib
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]
OUT_TMP = ROOT / ".asset-work" / "rendered"
OUT_OG = ROOT / "public" / "og"
OUT_TMP.mkdir(parents=True, exist_ok=True)
OUT_OG.mkdir(parents=True, exist_ok=True)

FONT_FILE = (ROOT / "node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2").as_uri()

BASE_CSS = f"""
@font-face {{ font-family: 'Space Grotesk'; src: url('{FONT_FILE}') format('woff2'); font-weight: 300 700; }}
* {{ box-sizing: border-box; margin: 0; padding: 0; }}
body {{ font-family: 'Space Grotesk', 'PingFang SC', 'HarmonyOS Sans SC', -apple-system, sans-serif; color: #182624; -webkit-font-smoothing: antialiased; }}
"""

PHONE_CSS = """
.board { width: 1680px; height: 1140px; padding: 64px 58px; background: radial-gradient(circle at 20% 10%, #E4F2F7 0%, #F2F8FA 45%, #EAF3F7 100%); display: flex; flex-direction: column; }
.board-head { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 42px; padding: 0 12px; }
.board-head h1 { font-size: 38px; color: #16343B; letter-spacing: -0.5px; }
.board-head p { font-size: 20px; color: #5B747C; margin-top: 10px; }
.board-badge { font-size: 18px; color: #2B7A8B; background: rgba(255,255,255,.8); padding: 10px 22px; border-radius: 999px; border: 1px solid #CBE3EA; }
.phones { display: flex; gap: 32px; justify-content: center; align-items: flex-start; }
.phone { width: 370px; height: 930px; background: #F6FAFB; border-radius: 44px; border: 10px solid #FFFFFF; box-shadow: 0 24px 56px rgba(31, 88, 108, 0.13), 0 0 0 1px #D6E6EC; overflow: hidden; position: relative; flex-shrink: 0; }
.phone:nth-child(2) { margin-top: 26px; }
.phone:nth-child(3) { margin-top: 8px; }
.statusbar { height: 42px; display: flex; justify-content: space-between; align-items: center; padding: 0 26px; font-size: 14px; font-weight: 600; color: #17343C; }
.statusbar.dark { background: transparent; }
.header { padding: 8px 22px 16px; text-align: center; font-size: 21px; font-weight: 600; color: #142F36; position: relative; }
.hero-card { margin: 4px 16px 16px; padding: 22px 20px; border-radius: 24px; background: linear-gradient(135deg, #BEE8F2 0%, #D8F3F8 55%, #EAF9FC 100%); }
.hero-card .hi { font-size: 14px; color: #4B707C; }
.hero-card h2 { font-size: 26px; color: #12333D; margin: 6px 0 10px; }
.hero-card .sub { font-size: 13px; color: #4C707B; }
.search { margin-top: 16px; background: rgba(255,255,255,.88); border-radius: 999px; height: 38px; display: flex; align-items: center; padding: 0 16px; font-size: 13px; color: #8AA4AD; }
.stats { margin: 0 16px 16px; background: #fff; border-radius: 20px; padding: 16px 8px; display: grid; grid-template-columns: repeat(4,1fr); text-align: center; box-shadow: 0 4px 14px rgba(30,80,100,.04); }
.stats .num { font-size: 23px; font-weight: 700; color: #153B45; }
.stats .num.warn { color: #D97706; }
.stats .lbl { font-size: 11px; color: #7B949C; margin-top: 5px; }
.sec-title { margin: 0 20px 10px; font-size: 16px; font-weight: 600; color: #1E3A42; display: flex; justify-content: space-between; }
.sec-title span { font-size: 12px; color: #8AA4AD; font-weight: 400; }
.apps { margin: 0 16px 18px; background: #fff; border-radius: 20px; padding: 16px 6px; display: grid; grid-template-columns: repeat(4,1fr); text-align: center; }
.app-ico { width: 42px; height: 42px; margin: 0 auto 8px; border-radius: 14px; display: flex; align-items: center; justify-content: center; font-size: 18px; font-weight: 700; color: #287A8A; background: #E4F4F7; }
.app-lbl { font-size: 12px; color: #435F67; }
.lesson { margin: 0 16px 11px; background: #fff; border-radius: 18px; padding: 14px 16px; display: flex; gap: 14px; align-items: flex-start; box-shadow: 0 2px 8px rgba(30,80,100,.03); }
.lesson .t { font-size: 15px; font-weight: 700; color: #16343B; min-width: 42px; }
.lesson .t small { display: block; font-size: 11px; font-weight: 400; color: #8AA4AD; margin-top: 3px; }
.lesson .body { flex: 1; }
.lesson .name { font-size: 15px; font-weight: 600; color: #183840; }
.lesson .meta { font-size: 12px; color: #7D969E; margin-top: 4px; }
.pill { display: inline-block; margin-top: 8px; font-size: 11px; padding: 3px 9px; border-radius: 99px; background: #E3F5EC; color: #22804E; }
.pill.warn { background: #FFF1DF; color: #C46A12; }
.pill.blue { background: #E2F2F7; color: #287A8A; }
.tabbar { position: absolute; bottom: 0; left: 0; right: 0; height: 64px; background: rgba(255,255,255,.96); border-top: 1px solid #E6F0F3; display: flex; justify-content: space-around; align-items: center; font-size: 12px; color: #8BA4AC; }
.tabbar b { color: #1E7E91; font-weight: 600; }
.seg { margin: 6px 20px 18px; background: #E7F1F4; border-radius: 13px; padding: 4px; display: flex; font-size: 14px; text-align: center; }
.seg div { flex: 1; padding: 8px 0; border-radius: 10px; color: #5E7B84; }
.seg .on { background: #246B7D; color: #fff; font-weight: 600; }
.date-nav { margin: 0 20px 14px; text-align: center; font-size: 18px; font-weight: 600; color: #173B45; }
.date-nav small { display: block; font-size: 12px; color: #7E98A0; font-weight: 400; margin-top: 3px; }
.profile { margin: 4px 16px 14px; background: linear-gradient(135deg,#C6ECF4,#E5F7FA); border-radius: 24px; padding: 20px; }
.profile-row { display: flex; align-items: center; gap: 14px; }
.avatar { width: 54px; height: 54px; border-radius: 50%; background: rgba(255,255,255,.85); color: #287A8A; font-size: 24px; font-weight: 700; display: flex; align-items: center; justify-content: center; }
.profile h3 { font-size: 21px; color: #153842; }
.profile .meta { font-size: 11px; color: #55757E; margin-top: 4px; }
.left-h { margin-top: 14px; display: flex; justify-content: space-between; font-size: 13px; color: #4B6E79; }
.left-h b { font-size: 22px; color: #1F7A8C; margin-right: 4px; }
.kv-card { margin: 0 16px 14px; background: #fff; border-radius: 20px; overflow: hidden; }
.kv { display: flex; justify-content: space-between; padding: 14px 18px; font-size: 13px; border-bottom: 1px solid #F0F5F7; color: #6D8790; }
.kv:last-child { border-bottom: none; }
.kv b { color: #213F48; font-weight: 500; }
.menu-list { margin: 0 16px 16px; background: #fff; border-radius: 20px; padding: 6px 18px; }
.menu-row { display: flex; align-items: center; justify-content: space-between; padding: 15px 0; border-bottom: 1px solid #F0F5F7; font-size: 14px; color: #22414A; font-weight: 500; }
.menu-row:last-child { border-bottom: none; }
.menu-row span:last-child { color: #9BB0B7; }
.muted-foot { text-align: center; font-size: 12px; color: #93ABB3; margin-top: 18px; }
"""

MINIPROGRAM_HTML = f"""<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><style>{BASE_CSS}{PHONE_CSS}</style></head>
<body><div class="board">
  <div class="board-head">
    <div><h1>教务管理系统 · 微信小程序</h1><p>教务工作台、排课课表、学员档案与移动办公一体化</p></div>
    <div class="board-badge">uni-app Vue 3 · 演示界面</div>
  </div>
  <div class="phones">
    <div class="phone">
      <div class="statusbar"><span>9:41</span><span>5G</span></div>
      <div class="hero-card">
        <div class="hi">下午好，林老师</div>
        <h2>教务工作台</h2>
        <div class="sub">城东校区 · 本周教学运行平稳</div>
        <div class="search">搜索学员 / 合同 / 班课</div>
      </div>
      <div class="stats">
        <div><div class="num">186</div><div class="lbl">在册学员</div></div>
        <div><div class="num">12</div><div class="lbl">本周新增</div></div>
        <div><div class="num">428.5</div><div class="lbl">本月课时</div></div>
        <div><div class="num warn">7</div><div class="lbl">续费跟进</div></div>
      </div>
      <div class="sec-title">常用应用 <span>全部</span></div>
      <div class="apps">
        <div><div class="app-ico">合</div><div class="app-lbl">合同</div></div>
        <div><div class="app-ico">班</div><div class="app-lbl">班课</div></div>
        <div><div class="app-ico">时</div><div class="app-lbl">课时</div></div>
        <div><div class="app-ico">批</div><div class="app-lbl">审批</div></div>
      </div>
      <div class="sec-title">今日课次 <span>共 3 节</span></div>
      <div class="lesson"><div class="t">09:00<small>10:00</small></div><div class="body"><div class="name">王可欣 · 小三英语</div><div class="meta">吴老师 · 城东 A302</div><span class="pill">已考勤</span></div></div>
      <div class="lesson"><div class="t">10:30<small>11:30</small></div><div class="body"><div class="name">周予安 · 小五数学</div><div class="meta">林老师 · 城东 B201</div><span class="pill warn">上课中</span></div></div>
      <div class="lesson"><div class="t">14:00<small>15:30</small></div><div class="body"><div class="name">三年级英语小班</div><div class="meta">赵老师 · 城东 A305</div><span class="pill blue">待上课</span></div></div>
      <div class="tabbar"><b>工作台</b><div>课表</div><div>学员</div><div>我的</div></div>
    </div>

    <div class="phone">
      <div class="statusbar"><span>9:41</span><span>5G</span></div>
      <div class="header">课表管理</div>
      <div class="seg"><div class="on">日视图</div><div>周视图</div><div>列表</div></div>
      <div class="date-nav">12 月 28 日<small>星期一 · 共 4 节课次</small></div>
      <div class="lesson"><div class="t">09:00<small>10:00</small></div><div class="body"><div class="name">王可欣 · 一对一英语</div><div class="meta">吴老师 · 教室 A302</div><span class="pill">已考勤</span></div></div>
      <div class="lesson"><div class="t">10:15<small>11:15</small></div><div class="body"><div class="name">林知夏 · 一对一数学</div><div class="meta">周老师 · 教室 B201</div><span class="pill">已考勤</span></div></div>
      <div class="lesson"><div class="t">14:00<small>15:30</small></div><div class="body"><div class="name">初二物理精品班</div><div class="meta">许老师 · 教室 C108</div><span class="pill blue">未开始</span></div></div>
      <div class="lesson"><div class="t">18:30<small>19:30</small></div><div class="body"><div class="name">周予安 · 一对一英语</div><div class="meta">吴老师 · 教室 A305</div><span class="pill blue">AI 辅助排课</span></div></div>
      <div class="tabbar"><div>工作台</div><b>课表</b><div>学员</div><div>我的</div></div>
    </div>

    <div class="phone">
      <div class="statusbar"><span>9:41</span><span>5G</span></div>
      <div class="header">学员档案</div>
      <div class="profile">
        <div class="profile-row">
          <div class="avatar">王</div>
          <div><h3>王可欣 <span style="font-size:12px;color:#22804E;font-weight:500">在读</span></h3><div class="meta">学号 EDU20260012 · 三年级 · 城东</div></div>
        </div>
        <div class="left-h"><span>剩余可用课时</span><span><b>42.5</b>课时</span></div>
      </div>
      <div class="sec-title">基础信息</div>
      <div class="kv-card">
        <div class="kv"><span>所属教务</span><b>林老师</b></div>
        <div class="kv"><span>联系电话</span><b>138****0000</b></div>
        <div class="kv"><span>主要课程</span><b>剑桥英语一对一</b></div>
      </div>
      <div class="sec-title">关联合同 <span>共 2 份</span></div>
      <div class="kv-card">
        <div class="kv"><span>EDU-20261200001</span><b>¥12,800 · 已审核</b></div>
        <div class="kv"><span>EDU-20261000019</span><b>¥9,600 · 已审核</b></div>
      </div>
      <div class="kv-card">
        <div class="kv"><span>最近一笔订金</span><b>¥2,000</b></div>
      </div>
      <div class="tabbar"><div>工作台</div><div>课表</div><b>学员</b><div>我的</div></div>
    </div>

    <div class="phone">
      <div class="statusbar"><span>9:41</span><span>5G</span></div>
      <div class="header">我的</div>
      <div class="profile">
        <div class="profile-row">
          <div class="avatar">林</div>
          <div><h3>林老师</h3><div class="meta">城东校区 · 教务主管</div></div>
        </div>
        <div class="meta" style="font-size:12px;color:#55757E;margin-top:12px">演示账号 edu_demo_01 · 教务角色权限</div>
      </div>
      <div class="menu-list">
        <div class="menu-row"><span>全部应用</span><span>›</span></div>
        <div class="menu-row"><span>待办审批（3）</span><span>›</span></div>
        <div class="menu-row"><span>消息中心</span><span>›</span></div>
      </div>
      <div class="menu-list">
        <div class="menu-row"><span>校区数据周报</span><span>›</span></div>
        <div class="menu-row"><span>课时对账表</span><span>›</span></div>
        <div class="menu-row"><span>角色与权限设置</span><span>›</span></div>
      </div>
      <div class="muted-foot">教务管理系统 · 小程序移动端</div>
      <div class="tabbar"><div>工作台</div><div>课表</div><div>学员</div><b>我的</b></div>
    </div>
  </div>
</div></body></html>
"""

ADMIN_CSS = """
.page { width: 1600px; height: 1000px; display: flex; background: #F4F6F9; }
.side { width: 248px; background: #172B2E; color: #D6E3E6; padding: 26px 18px; display: flex; flex-direction: column; }
.logo { display: flex; align-items: center; gap: 12px; padding: 0 10px 28px; border-bottom: 1px solid rgba(255,255,255,.08); margin-bottom: 20px; }
.logo-mark { width: 36px; height: 36px; border-radius: 10px; background: #3EA6B8; color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 20px; }
.logo h2 { font-size: 18px; color: #fff; font-weight: 600; }
.logo p { font-size: 12px; color: #8FB0B8; margin-top: 2px; }
.nav-item { padding: 13px 16px; border-radius: 10px; font-size: 15px; margin-bottom: 6px; color: #B8CDD2; display: flex; justify-content: space-between; }
.nav-item.on { background: #2A858F; color: #fff; font-weight: 600; }
.side-foot { margin-top: auto; font-size: 12px; color: #7FA0A9; padding: 12px; line-height: 1.7; }
.main { flex: 1; display: flex; flex-direction: column; }
.top { height: 72px; background: #fff; border-bottom: 1px solid #E7ECF1; display: flex; align-items: center; justify-content: space-between; padding: 0 32px; }
.crumb { font-size: 15px; color: #6E7C8B; }
.crumb b { color: #1B2D35; }
.top-right { display: flex; align-items: center; gap: 18px; font-size: 14px; color: #55636F; }
.content { padding: 26px 32px; }
.stats { display: grid; grid-template-columns: repeat(4,1fr); gap: 20px; margin-bottom: 24px; }
.stat { background: #fff; border-radius: 14px; padding: 20px 22px; border: 1px solid #E8EEF2; }
.stat .l { font-size: 13px; color: #748290; display: flex; justify-content: space-between; }
.stat .v { font-size: 32px; font-weight: 700; color: #162B31; margin-top: 10px; letter-spacing: -0.5px; }
.stat .d { font-size: 12px; color: #248A5B; margin-top: 8px; }
.panel { background: #fff; border-radius: 14px; border: 1px solid #E8EEF2; overflow: hidden; }
.toolbar { padding: 20px 24px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #EFF3F6; }
.filters { display: flex; gap: 12px; }
.inp { height: 38px; border: 1px solid #DCE4EA; border-radius: 8px; padding: 0 14px; font-size: 14px; color: #6B7885; display: flex; align-items: center; min-width: 168px; background: #FAFBFC; }
.btn { height: 38px; padding: 0 18px; border-radius: 8px; background: #1F49E0; color: #fff; font-size: 14px; display: flex; align-items: center; font-weight: 500; }
.btn.ghost { background: #fff; color: #35434E; border: 1px solid #DCE4EA; }
.btn.teal { background: #2A858F; }
table { width: 100%; border-collapse: collapse; font-size: 14px; }
th { background: #F8FAFB; text-align: left; color: #647380; font-weight: 500; padding: 14px 18px; border-bottom: 1px solid #EBF0F4; white-space: nowrap; }
td { padding: 15px 18px; border-bottom: 1px solid #F0F4F7; color: #23343E; white-space: nowrap; }
.tag { display: inline-block; padding: 3px 10px; border-radius: 99px; font-size: 12px; background: #E6F6EE; color: #228253; }
.tag.amber { background: #FFF3E0; color: #B96A0D; }
.tag.blue { background: #E8F0FE; color: #1F49E0; }
.link { color: #2A858F; margin-right: 14px; font-weight: 500; }
.pager { padding: 16px 24px; display: flex; justify-content: space-between; font-size: 13px; color: #6C7A87; }
"""


def build_web_admin() -> str:
    rows = [
        ("林知夏", "EDU20260021", "城东校区", "一对一英语（初二）", "36.0", "林老师", "在读", ""),
        ("王可欣", "EDU20260012", "城东校区", "英语一对一", "42.5", "林老师", "在读", ""),
        ("周予安", "EDU20260037", "城西校区", "小五数学思维", "18.0", "周老师", "续费跟进", "amber"),
        ("陈宇桐", "EDU20260048", "城东校区", "初二物理一对一", "54.0", "许老师", "在读", ""),
        ("许清禾", "EDU20260053", "城东校区", "KET 精品小班", "28.0", "赵老师", "在读", ""),
        ("赵思远", "EDU20260061", "城南校区", "高一数学一对一", "9.5", "林老师", "续费跟进", "amber"),
        ("苏晚晴", "EDU20260075", "城西校区", "PET 备考冲刺班", "62.0", "孙老师", "在读", ""),
    ]
    trs = ""
    for name, sid, campus, course, hours, edu, st, cls in rows:
        trs += f"<tr><td style='font-weight:600'>{name}</td><td style='font-family:monospace;color:#5B6B78'>{sid}</td><td>{campus}</td><td>{course}</td><td style='font-weight:600'>{hours}</td><td>{edu}</td><td><span class='tag {cls}'>{st}</span></td><td><span class='link'>档案</span><span class='link'>排课</span></td></tr>"
    return f"""<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><style>{BASE_CSS}{ADMIN_CSS}</style></head>
<body><div class="page">
  <aside class="side">
    <div class="logo"><div class="logo-mark">E</div><div><h2>教务管理系统</h2><p>Java 版 · 界面演示</p></div></div>
    <div class="nav-item">工作台概览</div>
    <div class="nav-item on">学员管理 <span>›</span></div>
    <div class="nav-item">班课管理</div>
    <div class="nav-item">一对一排课</div>
    <div class="nav-item">合同与订金</div>
    <div class="nav-item">课时统计对账</div>
    <div class="nav-item">审批中心</div>
    <div class="nav-item">系统与权限</div>
    <div class="side-foot">Spring Boot 3 · MyBatis-Plus<br>新老系统共用数据库逐模块切换</div>
  </aside>
  <div class="main">
    <div class="top"><div class="crumb">教务管理 &nbsp;/&nbsp; <b>学员管理</b></div><div class="top-right"><span>城东校区</span><span>林老师 · 教务</span></div></div>
    <div class="content">
      <div class="stats">
        <div class="stat"><div class="l"><span>在册学员总数</span><span>本月</span></div><div class="v">1,286</div><div class="d">较上月 +6.4%（演示数据）</div></div>
        <div class="stat"><div class="l"><span>本周排课节次</span><span>一对一 + 班课</span></div><div class="v">942</div><div class="d">冲突率 &lt; 0.3%</div></div>
        <div class="stat"><div class="l"><span>待跟进续费学员</span><span>剩余 ≤10 课时</span></div><div class="v">37</div><div class="d" style="color:#C46A12">已推送教务工作台</div></div>
        <div class="stat"><div class="l"><span>小程序端活跃教务</span><span>近 7 日</span></div><div class="v">64</div><div class="d">移动端考勤占比 78%</div></div>
      </div>
      <div class="panel">
        <div class="toolbar">
          <div class="filters"><div class="inp">学员姓名 / 学号</div><div class="inp">全部校区</div><div class="inp">全部课程类型</div><div class="btn teal">查询</div><div class="btn ghost">重置</div></div>
          <div style="display:flex;gap:12px"><div class="btn ghost">导出名册</div><div class="btn teal">+ 新增学员</div></div>
        </div>
        <table>
          <thead><tr><th>学员姓名</th><th>学号</th><th>所属校区</th><th>在读主课程</th><th>剩余课时</th><th>所属教务</th><th>状态</th><th>操作</th></tr></thead>
          <tbody>{trs}</tbody>
        </table>
        <div class="pager"><span>共 1,286 条记录（界面按模块演示重绘）</span><span>上一页 &nbsp; <b style="color:#2A858F">1</b> &nbsp; 2 &nbsp; 3 … &nbsp; 下一页</span></div>
      </div>
    </div>
  </div>
</div></body></html>
"""


MALL_BOARD = f"""<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><style>{BASE_CSS}
.page {{ width: 1600px; height: 1000px; display: flex; background: #F6F7F6; color: #1B2924; }}
.side {{ width: 250px; background: #1B2E26; color: #DDE8E2; padding: 28px 20px; display: flex; flex-direction: column; }}
.brand {{ display: flex; align-items: center; gap: 12px; padding: 0 8px 26px; border-bottom: 1px solid rgba(255,255,255,.1); margin-bottom: 22px; }}
.brand-mark {{ width: 38px; height: 38px; border-radius: 10px; background: #F4F0E6; color: #1B2E26; font-family: Georgia, serif; font-weight: 700; font-size: 22px; display: flex; align-items: center; justify-content: center; }}
.brand h2 {{ font-size: 20px; color: #fff; font-weight: 600; letter-spacing: 1px; }}
.brand p {{ font-size: 12px; color: #A8C0B3; margin-top: 3px; letter-spacing: 2px; }}
.nav {{ padding: 12px 14px; border-radius: 10px; font-size: 15px; color: #BDD0C5; margin-bottom: 6px; }}
.nav.on {{ background: rgba(255,255,255,.12); color: #fff; font-weight: 600; }}
.main {{ flex: 1; padding: 28px 34px; }}
.top {{ display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }}
.top h1 {{ font-size: 26px; font-weight: 700; color: #172A21; }}
.top .meta {{ font-size: 13px; color: #6E7F76; background: #fff; border: 1px solid #E1E7E3; padding: 8px 14px; border-radius: 99px; }}
.stats {{ display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-bottom: 24px; }}
.stat {{ background: #fff; border-radius: 16px; padding: 22px; border: 1px solid #E6ECE8; }}
.stat .l {{ font-size: 14px; color: #687A71; display: flex; justify-content: space-between; }}
.stat .v {{ font-size: 34px; font-weight: 700; margin-top: 12px; color: #182E24; }}
.stat .s {{ font-size: 12px; color: #26734D; margin-top: 8px; }}
.grid {{ display: grid; grid-template-columns: 1.15fr 1fr; gap: 22px; margin-bottom: 22px; }}
.card {{ background: #fff; border-radius: 16px; border: 1px solid #E6ECE8; padding: 22px 24px; }}
.card h3 {{ font-size: 17px; margin-bottom: 18px; color: #1D3328; display: flex; justify-content: space-between; }}
.card h3 span {{ font-size: 12px; color: #84958C; font-weight: 400; }}
.bar-row {{ margin-bottom: 15px; }}
.bar-top {{ display: flex; justify-content: space-between; font-size: 13px; color: #465A50; margin-bottom: 7px; }}
.bar-track {{ height: 10px; background: #EFF3F0; border-radius: 99px; overflow: hidden; }}
.bar-fill {{ height: 100%; background: #2C4D3E; border-radius: 99px; }}
.bar-fill.alt {{ background: #C6A77A; }}
table {{ width: 100%; border-collapse: collapse; font-size: 13.5px; }}
th {{ text-align: left; color: #74857B; font-weight: 500; background: #F7F9F8; padding: 12px 16px; }}
td {{ padding: 13px 16px; border-bottom: 1px solid #EFF3F0; color: #243A30; }}
.tag {{ font-size: 12px; padding: 3px 9px; border-radius: 99px; background: #E7F3EC; color: #237A4B; }}
.tag.gold {{ background: #F8F0E1; color: #97691F; }}
</style></head><body><div class="page">
  <aside class="side">
    <div class="brand"><div class="brand-mark">S</div><div><h2>BRAND STORE</h2><p>品牌私域 · 运营后台</p></div></div>
    <div class="nav on">运营概览看板</div>
    <div class="nav">酒款与商品管理</div>
    <div class="nav">订单与履约</div>
    <div class="nav">礼赠订单管理</div>
    <div class="nav">会员档案与画像</div>
    <div class="nav">标签与客户分群</div>
    <div class="nav">积分商城与券</div>
    <div class="nav">企微客户联动</div>
    <div class="nav">营销日历</div>
  </aside>
  <main class="main">
    <div class="top"><h1>私域经营与客户运营看板</h1><div class="meta">近 7 天 · 界面重绘 · 全部指标为演示数据</div></div>
    <div class="stats">
      <div class="stat"><div class="l"><span>支付成交金额</span><span>7 日</span></div><div class="v">¥ 486,200</div><div class="s">较上周期 +18.6%</div></div>
      <div class="stat"><div class="l"><span>礼赠订单占比</span><span>收礼人填址直发</span></div><div class="v">21.4%</div><div class="s">共 312 笔礼赠订单</div></div>
      <div class="stat"><div class="l"><span>画像完成率</span><span>问卷自动打标</span></div><div class="v">67.8%</div><div class="s">2,418 名会员完成画像</div></div>
      <div class="stat"><div class="l"><span>企微标签同步</span><span>外部联系人映射</span></div><div class="v">99.2%</div><div class="s">失败任务自动记录重试</div></div>
    </div>
    <div class="grid">
      <div class="card">
        <h3>会员来源结构 <span>首次来源锁定 · 不重复覆盖</span></h3>
        <div class="bar-row"><div class="bar-top"><span>线下品鉴会专属渠道码</span><b>38%</b></div><div class="bar-track"><div class="bar-fill" style="width:38%"></div></div></div>
        <div class="bar-row"><div class="bar-top"><span>企业微信社群与顾问分享</span><b>27%</b></div><div class="bar-track"><div class="bar-fill" style="width:27%"></div></div></div>
        <div class="bar-row"><div class="bar-top"><span>老客礼赠带来的新客</span><b>21%</b></div><div class="bar-track"><div class="bar-fill alt" style="width:21%"></div></div></div>
        <div class="bar-row"><div class="bar-top"><span>公众号与内容种草</span><b>14%</b></div><div class="bar-track"><div class="bar-fill alt" style="width:14%"></div></div></div>
      </div>
      <div class="card">
        <h3>标签分群 TOP 5 <span>支持跨组组合筛选与导出</span></h3>
        <div class="bar-row"><div class="bar-top"><span>偏好干白 · 风味清爽型</span><b>1,024 人</b></div><div class="bar-track"><div class="bar-fill" style="width:72%"></div></div></div>
        <div class="bar-row"><div class="bar-top"><span>商务礼赠需求 · 客单价 500+</span><b>846 人</b></div><div class="bar-track"><div class="bar-fill" style="width:58%"></div></div></div>
        <div class="bar-row"><div class="bar-top"><span>起泡酒与节庆场景</span><b>612 人</b></div><div class="bar-track"><div class="bar-fill alt" style="width:44%"></div></div></div>
        <div class="bar-row"><div class="bar-top"><span>高积分活跃兑换人群</span><b>488 人</b></div><div class="bar-track"><div class="bar-fill alt" style="width:35%"></div></div></div>
      </div>
    </div>
    <div class="card">
      <h3>积分兑券与企微联动实时流水 <span>扣积分 → 发券 → 同步标签 事务保障</span></h3>
      <table>
        <thead><tr><th>时间</th><th>业务动作</th><th>会员标签命中</th><th>事务结果</th><th>企微外部联系人同步</th><th>状态</th></tr></thead>
        <tbody>
          <tr><td>14:32:08</td><td>600 积分兑换干白满减券 ¥50</td><td>偏好干白 · 高复购</td><td>积分扣减与发券同一事务</td><td>已同步「高活跃会员」标签</td><td><span class="tag">成功</span></td></tr>
          <tr><td>14:31:45</td><td>完成口味画像问卷</td><td>偏好起泡酒 · 节庆礼赠</td><td>画像标签自动落库</td><td>企微标签同步成功</td><td><span class="tag">成功</span></td></tr>
          <tr><td>14:30:19</td><td>扫描品鉴会渠道码首次进入</td><td>首次来源：秋季品鉴会</td><td>来源锁定（防覆盖）</td><td>待绑定外部联系人</td><td><span class="tag gold">待关联</span></td></tr>
        </tbody>
      </table>
    </div>
  </main>
</div></body></html>
"""

AD_BOARD = f"""<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><style>{BASE_CSS}
.page {{ width: 1600px; height: 1000px; background: #F5F7FA; color: #1F2A37; display: flex; flex-direction: column; }}
.topbar {{ height: 64px; background: #141D28; color: #D5DEE9; display: flex; align-items: center; justify-content: space-between; padding: 0 28px; }}
.logo {{ font-size: 23px; font-weight: 700; color: #fff; margin-right: 36px; letter-spacing: -0.3px; }}
.navs {{ display: flex; gap: 30px; font-size: 15px; flex: 1; height: 64px; align-items: center; }}
.navs div {{ line-height: 1; height: 61px; display: flex; align-items: center; }}
.navs .on {{ color: #fff; border-bottom: 3px solid #3B82F6; font-weight: 600; }}
.top-r {{ font-size: 13px; color: #93A3B5; }}
.body {{ flex: 1; display: flex; overflow: hidden; }}
.side {{ width: 196px; background: #fff; border-right: 1px solid #E5E9F0; padding: 20px 12px; }}
.ch {{ display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-radius: 8px; font-size: 15px; color: #374151; margin-bottom: 6px; }}
.ch.on {{ background: #E8F0FE; color: #1D4ED8; font-weight: 600; }}
.ico {{ width: 20px; height: 20px; border-radius: 5px; display: inline-flex; align-items: center; justify-content: center; color: #fff; font-size: 11px; font-weight: 700; }}
.main {{ flex: 1; padding: 22px 26px; overflow: hidden; }}
.tabs {{ display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #E5E9F0; margin-bottom: 20px; }}
.tab-list {{ display: flex; gap: 28px; font-size: 15px; color: #7C8798; }}
.tab-list div {{ padding-bottom: 14px; }}
.tab-list .on {{ color: #111827; font-weight: 700; border-bottom: 3px solid #2563EB; margin-bottom: -1px; }}
.actions {{ display: flex; gap: 10px; align-items: center; font-size: 13px; }}
.abtn {{ background: #fff; border: 1px solid #D8DFE8; border-radius: 7px; padding: 8px 14px; color: #374151; }}
.abtn.primary {{ background: #1677FF; color: #fff; border-color: #1677FF; }}
.filters {{ display: flex; gap: 14px; margin-bottom: 18px; font-size: 13px; }}
.fbox {{ background: #fff; border: 1px solid #E2E7EF; border-radius: 7px; padding: 9px 14px; color: #7B8695; width: 230px; display: flex; justify-content: space-between; }}
.table-wrap {{ background: #fff; border: 1px solid #E5E9F0; border-radius: 10px; overflow: hidden; position: relative; }}
table {{ border-collapse: collapse; font-size: 13px; white-space: nowrap; width: 100%; }}
th {{ background: #F8FAFC; color: #5B6675; text-align: right; padding: 14px 14px; font-weight: 500; border-bottom: 1px solid #E8EDF4; }}
th:first-child {{ text-align: left; padding-left: 20px; }}
td {{ padding: 14px 14px; text-align: right; border-bottom: 1px solid #EEF2F6; font-variant-numeric: tabular-nums; color: #1F2937; }}
td:first-child {{ text-align: left; padding-left: 20px; font-weight: 500; color: #111827; }}
tr.sum td {{ background: #F1F5FB; font-weight: 700; color: #111827; }}
.badge {{ font-size: 11px; padding: 2px 7px; border-radius: 4px; background: #DCFCE7; color: #15803D; }}
.badge.learn {{ background: #E0E7FF; color: #3730A3; }}
.fade-r {{ position: absolute; top: 0; right: 0; bottom: 0; width: 70px; background: linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,.96)); pointer-events: none; }}
.foot {{ margin-top: 14px; font-size: 13px; color: #6B7280; display: flex; justify-content: space-between; }}
.bottom-grid {{ display: grid; grid-template-columns: 1fr 1.3fr; gap: 22px; margin-top: 22px; }}
.panel {{ background: #fff; border: 1px solid #E5E9F0; border-radius: 10px; padding: 18px 22px; }}
.panel h4 {{ font-size: 15px; color: #1F2937; margin-bottom: 14px; font-weight: 600; display: flex; justify-content: space-between; }}
.panel h4 span {{ font-size: 12px; color: #8A94A3; font-weight: 400; }}
.pbar {{ display: flex; align-items: center; gap: 12px; margin-bottom: 12px; font-size: 12.5px; color: #4B5563; }}
.pbar .lbl {{ width: 64px; }}
.pbar .track {{ flex: 1; height: 12px; background: #F1F5F9; border-radius: 6px; overflow: hidden; }}
.pbar .fill {{ height: 100%; background: #2563EB; border-radius: 6px; }}
.pbar b {{ width: 86px; text-align: right; color: #111827; }}
.kpi-strip {{ display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }}
.kpi-mini {{ background: #F8FAFC; border-radius: 8px; padding: 14px; }}
.kpi-mini .l {{ font-size: 12px; color: #64748B; }}
.kpi-mini .v {{ font-size: 24px; font-weight: 700; color: #0F172A; margin-top: 6px; }}
</style></head><body><div class="page">
  <div class="topbar">
    <div class="logo">AdOps Console</div>
    <div class="navs"><div class="on">Promotion</div><div>Creatives</div><div>Management</div><div>Tools</div><div>Smart Assistant</div></div>
    <div class="top-r">界面骨架重绘 · 虚构演示数据</div>
  </div>
  <div class="body">
    <aside class="side">
      <div class="ch">Summary 总览</div>
      <div class="ch on"><span class="ico" style="background:#2563EB">M</span> Meta</div>
      <div class="ch"><span class="ico" style="background:#16A34A">G</span> Google</div>
      <div class="ch"><span class="ico" style="background:#111827">T</span> TikTok</div>
      <div class="ch"><span class="ico" style="background:#4B5563">A</span> Apple</div>
    </aside>
    <main class="main">
      <div class="tabs">
        <div class="tab-list"><div>Accounts</div><div class="on">Campaigns</div><div>Ad Sets</div><div>Ads</div><div>Creatives</div><div>Posts</div><div>Feed</div></div>
        <div class="actions"><div class="abtn">Date: 近 7 天</div><div class="abtn">Breakdown: 渠道 + 站点</div><div class="abtn">Columns 自定义列 (20)</div><div class="abtn primary">+ Create</div></div>
      </div>
      <div class="filters">
        <div class="fbox"><span>Ad Account: 全部授权账户</span><span>⌄</span></div>
        <div class="fbox"><span>Campaign Status: Active</span><span>⌄</span></div>
        <div class="fbox"><span>Currency: USD</span><span>⌄</span></div>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Campaign 名称</th><th>状态</th><th>Impression</th><th>Click</th><th>CTR</th><th>Cost (USD)</th><th>CPC</th><th>Conversion</th><th>CVR</th><th>New User</th><th>Cost/New User</th></tr></thead>
          <tbody>
            <tr class="sum"><td>Summary</td><td>-</td><td>4,706,000</td><td>130,940</td><td>2.78%</td><td>188,992.10</td><td>1.44</td><td>4,099</td><td>3.13%</td><td>2,927</td><td>64.56</td></tr>
            <tr><td>EU_Store_Autumn_Prospecting</td><td><span class="badge">Active</span></td><td>842,000</td><td>21,892</td><td>2.60%</td><td>32,450.80</td><td>1.48</td><td>642</td><td>2.93%</td><td>498</td><td>65.16</td></tr>
            <tr><td>Search_UK_BrandCore_Exact</td><td><span class="badge">Active</span></td><td>320,000</td><td>25,600</td><td>8.00%</td><td>41,200.00</td><td>1.61</td><td>768</td><td>3.00%</td><td>512</td><td>80.47</td></tr>
            <tr><td>TikTok_SparkAds_Tasting_NL</td><td><span class="badge">Active</span></td><td>1,250,000</td><td>30,000</td><td>2.40%</td><td>15,800.50</td><td>0.53</td><td>236</td><td>0.79%</td><td>208</td><td>75.96</td></tr>
            <tr><td>PMax_EU_HighIntent_Bundle</td><td><span class="badge">Active</span></td><td>940,000</td><td>19,740</td><td>2.10%</td><td>28,400.60</td><td>1.44</td><td>492</td><td>2.49%</td><td>365</td><td>77.81</td></tr>
            <tr><td>DE_Creator_UGC_Authorized_Post</td><td><span class="badge learn">Learning</span></td><td>268,000</td><td>6,432</td><td>2.40%</td><td>9,810.20</td><td>1.53</td><td>124</td><td>1.93%</td><td>102</td><td>96.18</td></tr>
            <tr><td>UK_Gifting_Stories_Retargeting</td><td><span class="badge">Active</span></td><td>512,000</td><td>11,776</td><td>2.30%</td><td>19,280.40</td><td>1.64</td><td>318</td><td>2.70%</td><td>241</td><td>80.00</td></tr>
            <tr><td>ASA_Category_Discovery_01</td><td><span class="badge">Active</span></td><td>96,000</td><td>8,640</td><td>9.00%</td><td>12,480.00</td><td>1.44</td><td>620</td><td>7.18%</td><td>470</td><td>26.55</td></tr>
            <tr><td>Meta_Lookalike_Purchasers_2pct</td><td><span class="badge">Active</span></td><td>478,000</td><td>6,860</td><td>1.43%</td><td>29,570.60</td><td>4.31</td><td>653</td><td>9.52%</td><td>481</td><td>61.48</td></tr>
          </tbody>
        </table>
        <div class="fade-r"></div>
      </div>
      <div class="foot"><span>Total 128 campaigns · 20+ 可配置指标列 · 支持横向滚动、Breakdown 拆分与异步导出</span><span>20 / page</span></div>
      <div class="bottom-grid">
        <div class="panel">
          <h4>渠道消耗与转化贡献 <span>按统一 USD 口径汇总</span></h4>
          <div class="pbar"><span class="lbl">Meta</span><div class="track"><div class="fill" style="width:46%"></div></div><b>$81,011</b></div>
          <div class="pbar"><span class="lbl">Google</span><div class="track"><div class="fill" style="width:36%"></div></div><b>$69,600</b></div>
          <div class="pbar"><span class="lbl">TikTok</span><div class="track"><div class="fill" style="width:24%"></div></div><b>$25,420</b></div>
          <div class="pbar"><span class="lbl">Apple</span><div class="track"><div class="fill" style="width:12%"></div></div><b>$12,960</b></div>
        </div>
        <div class="panel">
          <h4>核心效率指标速览 <span>Summary 按汇总值重算比率</span></h4>
          <div class="kpi-strip">
            <div class="kpi-mini"><div class="l">综合点击率 CTR</div><div class="v">2.78%</div></div>
            <div class="kpi-mini"><div class="l">新客转化成本</div><div class="v">$64.56</div></div>
            <div class="kpi-mini"><div class="l">活跃 Campaign</div><div class="v">128</div></div>
          </div>
          <div style="font-size:12px;color:#6B7280;margin-top:14px">渠道预算与账户权限按角色隔离 · 操作日志可追溯 · 支持定时同步媒体侧最新状态</div>
        </div>
      </div>
    </main>
  </div>
</div></body></html>
"""

PHONE_PAGE_CSS = """
* { box-sizing: border-box; margin: 0; padding: 0; }
body { width: 390px; height: 844px; overflow: hidden; background: #F6F3EC; color: #22322D; font-family: 'Space Grotesk', 'PingFang SC', sans-serif; }
.status { height: 42px; padding: 12px 22px 0; display: flex; justify-content: space-between; align-items: center; font-size: 12px; font-weight: 600; color: #253A33; }
.topbar { height: 48px; padding: 0 20px; display: flex; align-items: center; justify-content: space-between; }
.topbar b { font-size: 16px; letter-spacing: .5px; }
.topbar span { color: #778982; font-size: 12px; }
.hero-brand { margin: 8px 16px 0; border-radius: 24px; padding: 22px; min-height: 238px; color: #F8F4E9; background: linear-gradient(145deg, #253C32 0%, #405E4B 58%, #A38760 130%); position: relative; overflow: hidden; }
.hero-brand::after { content: ''; position: absolute; width: 180px; height: 180px; border-radius: 50%; right: -50px; bottom: -76px; background: rgba(255,255,255,.09); }
.kicker { font-size: 11px; letter-spacing: 2.2px; opacity: .72; }
.hero-brand h1 { font-family: Georgia, 'Songti SC', serif; font-size: 29px; line-height: 1.2; margin-top: 16px; }
.hero-brand p { font-size: 12px; line-height: 1.7; margin-top: 10px; opacity: .82; max-width: 250px; }
.hero-pill { display: inline-block; margin-top: 18px; padding: 7px 13px; border: 1px solid rgba(255,255,255,.34); border-radius: 999px; font-size: 11px; }
.quick-grid { margin: 16px 16px 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
.quick { background: #fff; border-radius: 16px; padding: 12px 4px 10px; text-align: center; border: 1px solid #E8E3D8; }
.quick i { display: flex; width: 34px; height: 34px; margin: 0 auto 7px; align-items: center; justify-content: center; border-radius: 12px; background: #F0F4EC; color: #45624E; font-style: normal; font-size: 14px; font-weight: 700; }
.quick span { font-size: 10px; color: #5D7068; }
.section { margin: 18px 16px 0; display: flex; justify-content: space-between; align-items: baseline; }
.section h2 { font-size: 17px; }
.section span { font-size: 11px; color: #84958E; }
.catalog { margin: 10px 16px 0; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.item { background: #fff; border-radius: 18px; padding: 10px; border: 1px solid #EAE5DB; }
.bottle { height: 136px; border-radius: 13px; background: linear-gradient(150deg, #DCE5D7, #F5EBDA 62%, #C9A98B); position: relative; overflow: hidden; }
.bottle::before { content: ''; position: absolute; width: 23px; height: 98px; left: 50%; top: 20px; transform: translateX(-50%); border-radius: 8px 8px 12px 12px; background: linear-gradient(90deg, #244536, #496752 72%, #1F392D); }
.bottle.alt { background: linear-gradient(150deg, #E8D8C3, #F7EDE0 60%, #C6A989); }
.bottle.alt::before { background: linear-gradient(90deg, #633C34, #9B6255 72%, #57312C); }
.item b { display: block; margin-top: 9px; font-size: 12px; }
.item small { display: block; margin-top: 4px; color: #82928C; font-size: 10px; }
.item strong { display: block; margin-top: 7px; color: #7B4C35; font-size: 13px; }
.tabs { position: absolute; bottom: 0; left: 0; right: 0; height: 64px; background: rgba(255,255,255,.96); border-top: 1px solid #E8E3D8; display: grid; grid-template-columns: repeat(4, 1fr); align-items: center; text-align: center; font-size: 10px; color: #8A9993; }
.tabs b { color: #345A45; }
.detail-visual { height: 300px; margin: 8px 16px 0; border-radius: 24px; background: linear-gradient(145deg, #DCE7DF, #F4EBDC 58%, #CAA989); position: relative; overflow: hidden; }
.bottle-lg { position: absolute; width: 72px; height: 222px; left: 50%; top: 44px; transform: translateX(-50%); border-radius: 18px 18px 24px 24px; background: linear-gradient(90deg, #1E3B2E, #49654F 68%, #193226); box-shadow: 0 20px 35px rgba(30,50,40,.25); }
.bottle-lg::before { content: ''; position: absolute; width: 30px; height: 58px; left: 21px; top: -43px; border-radius: 8px 8px 0 0; background: #294738; box-shadow: inset 0 -12px 0 #AF8C60; }
.bottle-label { position: absolute; left: 8px; right: 8px; top: 86px; padding: 13px 6px; background: #F4EBDD; color: #35493F; text-align: center; font-family: Georgia, serif; font-size: 8px; letter-spacing: 1px; }
.detail-copy { margin: 18px 20px 0; }
.detail-copy h1 { font-family: Georgia, 'Songti SC', serif; font-size: 25px; color: #263A31; }
.detail-copy .sub { margin-top: 8px; color: #7C8D86; font-size: 12px; line-height: 1.7; }
.price { margin-top: 16px; display: flex; align-items: baseline; gap: 10px; }
.price b { color: #7B4834; font-size: 25px; }
.price span { color: #A7A49E; font-size: 12px; text-decoration: line-through; }
.spec { margin: 16px 20px 0; padding: 14px 16px; background: #fff; border: 1px solid #E9E4DA; border-radius: 16px; display: flex; justify-content: space-between; font-size: 12px; }
.notes { margin: 13px 20px 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.note { background: #EEF3EC; padding: 10px 8px; border-radius: 12px; text-align: center; font-size: 10px; color: #50665B; }
.buybar { position: absolute; bottom: 0; left: 0; right: 0; height: 76px; padding: 12px 16px 18px; background: #fff; border-top: 1px solid #E9E4DA; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.buybar button { border: 0; border-radius: 14px; font-size: 13px; font-weight: 700; }
.buybar .mine { background: #EEF2EC; color: #3E5B4B; }
.buybar .primary { background: #355C48; color: #fff; }
.gift-hero { margin: 10px 16px 0; padding: 28px 22px; min-height: 218px; border-radius: 26px; background: linear-gradient(150deg, #432D2C, #7B5348 62%, #D3B38C 130%); color: #FFF8EA; position: relative; overflow: hidden; }
.gift-hero::after { content: 'G'; position: absolute; right: 16px; bottom: -36px; font-family: Georgia, serif; font-size: 150px; color: rgba(255,255,255,.08); }
.gift-hero .kicker { letter-spacing: 2.5px; }
.gift-hero h1 { margin-top: 16px; font-family: Georgia, 'Songti SC', serif; font-size: 31px; }
.gift-hero p { margin-top: 12px; max-width: 255px; font-size: 12px; line-height: 1.8; opacity: .86; }
.gift-steps { margin: 16px 16px 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
.step { background: #fff; border: 1px solid #E9E2D8; border-radius: 16px; padding: 14px 5px 12px; text-align: center; }
.step b { display: flex; width: 27px; height: 27px; margin: 0 auto 8px; border-radius: 50%; align-items: center; justify-content: center; background: #F2E8DD; color: #79523D; font-size: 12px; }
.step span { font-size: 10px; line-height: 1.4; color: #5C6F66; }
.gift-card { margin: 16px 16px 0; background: #fff; border: 1px solid #E9E2D8; border-radius: 20px; padding: 18px; }
.gift-card h2 { font-size: 16px; color: #2E4038; }
.gift-rule { display: flex; gap: 10px; margin-top: 14px; color: #6C7D76; font-size: 11px; line-height: 1.65; }
.gift-rule i { flex: 0 0 6px; width: 6px; height: 6px; margin-top: 6px; border-radius: 50%; background: #A07054; }
.gift-cta { position: absolute; left: 16px; right: 16px; bottom: 22px; height: 48px; border-radius: 15px; background: #3E5549; color: #fff; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; }
"""

PHONE_HOME_HTML = """<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><style>__CSS__</style></head><body>
  <div class="status"><span>9:41</span><span>5G</span></div>
  <div class="topbar"><b>品牌私域</b><span>PRIVATE STORE</span></div>
  <div class="hero-brand">
    <div class="kicker">COASTAL SELECTION</div>
    <h1>海岸风土<br>精选佳酿</h1>
    <p>品牌直营，低度微醺精选。由海岸气候与矿物感组成的清爽风味系列。</p>
    <span class="hero-pill">查看本周新品</span>
  </div>
  <div class="quick-grid">
    <div class="quick"><i>新</i><span>新品首发</span></div>
    <div class="quick"><i>礼</i><span>好友礼赠</span></div>
    <div class="quick"><i>选</i><span>精选好物</span></div>
    <div class="quick"><i>会</i><span>会员中心</span></div>
  </div>
  <div class="section"><h2>本周精选</h2><span>全部 ›</span></div>
  <div class="catalog">
    <div class="item"><div class="bottle"></div><b>海岸长相思 2025</b><small>清爽果香 · 750ml</small><strong>¥ 128</strong></div>
    <div class="item"><div class="bottle alt"></div><b>山谷黑皮诺 2024</b><small>柔和果味 · 750ml</small><strong>¥ 168</strong></div>
  </div>
  <div class="tabs"><b>首页</b><span>分类</span><span>会员</span><span>购物车</span></div>
</body></html>"""

PHONE_DETAIL_HTML = """<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><style>__CSS__</style></head><body>
  <div class="status"><span>9:41</span><span>5G</span></div>
  <div class="topbar"><b>商品详情</b><span>分享</span></div>
  <div class="detail-visual"><div class="bottle-lg"><div class="bottle-label">COASTAL<br>RESERVE<br>2025</div></div></div>
  <div class="detail-copy">
    <h1>海岸长相思 2025</h1>
    <p class="sub">柠檬凝乳、白油桃与清爽海风收尾 · 750ml</p>
    <div class="price"><b>¥ 99.00</b><span>¥ 129.80</span></div>
  </div>
  <div class="spec"><span>选择默认规格</span><b>750ml × 1 ›</b></div>
  <div class="notes"><div class="note">清爽酸度</div><div class="note">果香明亮</div><div class="note">佐餐百搭</div></div>
  <div class="buybar"><button class="mine">加入购物车</button><button class="primary">立即购买</button></div>
</body></html>"""

PHONE_GIFT_HTML = """<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><style>__CSS__</style></head><body>
  <div class="status"><span>9:41</span><span>5G</span></div>
  <div class="topbar"><b>好友礼赠</b><span>记录</span></div>
  <div class="gift-hero">
    <div class="kicker">GIFTING</div>
    <h1>以酒寄意<br>礼赠好友</h1>
    <p>挑选品牌直营佳酿并完成支付，生成单笔专属分享卡片；好友自行填写收货地址，双方隐私严格隔离。</p>
  </div>
  <div class="gift-steps">
    <div class="step"><b>1</b><span>选择佳酿</span></div>
    <div class="step"><b>2</b><span>支付留言</span></div>
    <div class="step"><b>3</b><span>分享好友</span></div>
    <div class="step"><b>4</b><span>好友填址</span></div>
  </div>
  <div class="gift-card">
    <h2>礼赠保障规则</h2>
    <div class="gift-rule"><i></i><span>仅支付成功的礼赠订单可分享领取，单笔链接唯一绑定。</span></div>
    <div class="gift-rule"><i></i><span>收礼人看不到送礼人的其他订单、余额、积分与账户信息。</span></div>
    <div class="gift-rule"><i></i><span>超过领取有效期仍未领取时，订单自动取消并原路退款。</span></div>
    <div class="gift-rule"><i></i><span>酒类商品仅向年满 18 周岁的成年人销售与礼赠。</span></div>
  </div>
  <div class="gift-cta">开始挑选礼赠佳酿</div>
</body></html>"""

WORKBENCH_CSS = """
* { box-sizing: border-box; margin: 0; padding: 0; }
body { width: 1600px; height: 910px; overflow: hidden; background: #F5F7F8; color: #20312D; font-family: 'Space Grotesk', 'PingFang SC', sans-serif; }
.app { display: grid; grid-template-columns: 278px 1fr; height: 910px; }
.side { background: #142825; color: #E8F0ED; padding: 24px 18px; display: flex; flex-direction: column; }
.brand { display: flex; align-items: center; gap: 11px; font-size: 19px; font-weight: 700; padding: 0 6px 20px; border-bottom: 1px solid rgba(255,255,255,.1); }
.mark { width: 34px; height: 34px; border-radius: 11px; background: #2A7A82; display: flex; align-items: center; justify-content: center; font-size: 16px; }
.new { margin-top: 18px; height: 42px; border-radius: 11px; background: #2A7A82; display: flex; align-items: center; justify-content: center; font-size: 14px; font-weight: 600; }
.side-label { margin: 22px 8px 9px; font-size: 11px; color: #819A94; letter-spacing: 1px; }
.conv { padding: 12px 13px; border-radius: 10px; background: rgba(255,255,255,.08); margin-bottom: 8px; }
.conv b { display: block; font-size: 13px; font-weight: 600; }
.conv small { display: block; margin-top: 5px; color: #8FA6A0; font-size: 11px; }
.account { margin-top: auto; padding: 13px; border-radius: 12px; background: rgba(255,255,255,.05); display: flex; align-items: center; gap: 10px; font-size: 12px; color: #B8CAC5; }
.avatar { width: 32px; height: 32px; border-radius: 50%; background: #3D6B64; display: flex; align-items: center; justify-content: center; color: #fff; font-weight: 700; }
.main { display: flex; flex-direction: column; min-width: 0; }
.top { height: 68px; background: #fff; border-bottom: 1px solid #E3E9E7; padding: 0 30px; display: flex; align-items: center; justify-content: space-between; }
.top h1 { font-size: 17px; }
.top .meta { font-size: 12px; color: #71827D; }
.chat { flex: 1; overflow: hidden; padding: 28px 42px 18px; }
.user-row { display: flex; justify-content: flex-end; margin-bottom: 24px; }
.user-msg { max-width: 630px; padding: 15px 19px; border-radius: 17px 17px 4px 17px; background: #234F48; color: #fff; font-size: 15px; line-height: 1.7; }
.assistant { display: grid; grid-template-columns: 42px 1fr; gap: 16px; max-width: 1180px; }
.ai-avatar { width: 38px; height: 38px; border-radius: 12px; background: #DCEFE9; color: #25665D; display: flex; align-items: center; justify-content: center; font-weight: 700; }
.bubble { background: #fff; border: 1px solid #E2E9E6; border-radius: 18px; padding: 22px 24px; box-shadow: 0 16px 40px -34px rgba(25,48,42,.5); }
.bubble > p { font-size: 15px; line-height: 1.8; color: #334942; }
.bubble ul { margin: 12px 0 0 19px; font-size: 13px; line-height: 1.85; color: #5A6E68; }
.plan { margin-top: 20px; border: 1px solid #DFE8E5; border-radius: 14px; overflow: hidden; }
.plan-head { padding: 13px 16px; background: #F5F9F7; display: flex; align-items: center; justify-content: space-between; font-size: 13px; font-weight: 700; }
.badge { padding: 5px 10px; border-radius: 99px; background: #FFF1DA; color: #A46410; font-size: 11px; }
table { width: 100%; border-collapse: collapse; font-size: 13px; }
th { text-align: left; padding: 11px 14px; color: #7B8C86; background: #FBFCFC; border-bottom: 1px solid #E8EEEC; font-weight: 500; }
td { padding: 13px 14px; color: #2C413A; border-bottom: 1px solid #EEF2F0; }
.ok { color: #23815D; font-weight: 600; }
.actions { margin-top: 17px; display: flex; align-items: center; gap: 12px; }
.btn { height: 40px; padding: 0 18px; border-radius: 10px; display: inline-flex; align-items: center; font-size: 13px; font-weight: 700; }
.btn.primary { background: #2A7A82; color: #fff; }
.btn.ghost { background: #fff; border: 1px solid #D9E3E0; color: #566A64; }
.note { margin-left: 4px; color: #8A9B95; font-size: 11px; }
.composer-wrap { padding: 16px 42px 22px; background: #fff; border-top: 1px solid #E4EAE8; }
.composer { height: 68px; border: 1px solid #D8E2DF; border-radius: 16px; background: #FAFCFB; padding: 13px 16px; display: flex; align-items: flex-start; justify-content: space-between; }
.composer span { color: #97A7A2; font-size: 14px; }
.send { width: 42px; height: 42px; border-radius: 12px; background: #2A7A82; color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 700; }
.footnote { margin-top: 9px; text-align: center; color: #93A39E; font-size: 11px; }
"""

WORKBENCH_HTML = """<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><style>__CSS__</style></head><body>
<div class="app">
  <aside class="side">
    <div class="brand"><span class="mark">AI</span>教务 AI 助手</div>
    <div class="new">＋ 新对话</div>
    <div class="side-label">最近对话</div>
    <div class="conv"><b>给张同学排下周 3 节一对一英语</b><small>排课草稿 · 待人审确认</small></div>
    <div class="conv"><b>查看本周未考勤课次</b><small>只读查询 · 已完成</small></div>
    <div class="account"><span class="avatar">E</span><span>demo@example.edu<br>教务角色 · 演示环境</span></div>
  </aside>
  <main class="main">
    <div class="top"><h1>给张同学排下周 3 节一对一英语</h1><div class="meta">本地演示 · 不连接生产库</div></div>
    <div class="chat">
      <div class="user-row"><div class="user-msg">给张同学排下周 3 节一对一英语，周三晚上有安排不排。</div></div>
      <div class="assistant">
        <div class="ai-avatar">AI</div>
        <div class="bubble">
          <p>已为「张同学」生成可落库方案。整批冲突检测通过，但尚未写入业务系统：</p>
          <ul>
            <li>时间：2026-12-30 19:00–20:00（1 课时）</li>
            <li>课程：初二英语一对一</li>
            <li>老师：王老师；可用课时：12</li>
          </ul>
          <div class="plan">
            <div class="plan-head"><span>一对一排课 · 待确认</span><span class="badge">人审闸门</span></div>
            <table>
              <thead><tr><th>学员</th><th>时间</th><th>课程</th><th>老师</th><th>冲突检测</th><th>可用课时</th></tr></thead>
              <tbody><tr><td>张同学</td><td>2026-12-30 19:00–20:00</td><td>初二英语一对一</td><td>王老师</td><td class="ok">通过</td><td>12</td></tr></tbody>
            </table>
          </div>
          <div class="actions"><span class="btn primary">确认排课</span><span class="btn ghost">换时段重试</span><span class="note">确认后经审批闸门写回 Java；未确认不落库。</span></div>
        </div>
      </div>
    </div>
    <div class="composer-wrap">
      <div class="composer"><span>给教务 AI 助手发送消息，或输入 /skill-name</span><span class="send">↑</span></div>
      <div class="footnote">内容由 Agent 生成；写回仍需审批。</div>
    </div>
  </main>
</div>
</body></html>"""

WIDGET_CSS = """
* { box-sizing: border-box; margin: 0; padding: 0; }
body { width: 1600px; height: 1000px; overflow: hidden; background: #F2F5F7; color: #263A36; font-family: 'Space Grotesk', 'PingFang SC', sans-serif; }
.host { display: grid; grid-template-columns: 226px 1fr; height: 1000px; filter: saturate(.82); }
.side { background: #173237; color: #DDE8EA; padding: 22px 17px; }
.logo { display: flex; align-items: center; gap: 10px; padding: 2px 8px 22px; border-bottom: 1px solid rgba(255,255,255,.09); font-weight: 700; }
.logo i { width: 32px; height: 32px; border-radius: 9px; background: #41A0AE; display: flex; align-items: center; justify-content: center; font-style: normal; }
.nav { margin-top: 18px; padding: 12px 13px; border-radius: 9px; font-size: 14px; color: #ADC5CA; }
.nav.on { background: #2A7F8A; color: #fff; font-weight: 600; }
.main { background: #F3F6F8; }
.top { height: 66px; background: #fff; border-bottom: 1px solid #E3E9EC; padding: 0 30px; display: flex; align-items: center; justify-content: space-between; }
.top b { font-size: 16px; }
.top span { font-size: 13px; color: #74858B; }
.content { padding: 26px 30px; }
.stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
.stat { background: #fff; border: 1px solid #E4EAED; border-radius: 14px; padding: 19px; }
.stat small { color: #78888E; font-size: 12px; }
.stat b { display: block; margin-top: 9px; font-size: 29px; color: #1D363B; }
.panel { margin-top: 20px; background: #fff; border: 1px solid #E4EAED; border-radius: 14px; padding: 20px; }
.panel h2 { font-size: 16px; }
.rows { margin-top: 14px; }
.row { display: grid; grid-template-columns: 110px 1fr 120px 120px; gap: 16px; padding: 14px 0; border-top: 1px solid #EEF2F4; font-size: 13px; color: #5E7076; }
.row b { color: #263E43; }
.overlay { position: absolute; left: 340px; top: 188px; width: 610px; padding: 30px 32px; border-radius: 24px; background: rgba(20,40,37,.94); color: #fff; box-shadow: 0 30px 80px -28px rgba(9,25,23,.7); }
.overlay .eyebrow { font-size: 12px; color: #8FB8FF; letter-spacing: 1px; }
.overlay h1 { margin-top: 10px; font-size: 30px; }
.overlay p { margin-top: 12px; font-size: 14px; line-height: 1.8; color: #BED0CC; }
.code { margin-top: 18px; padding: 14px 16px; border-radius: 12px; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.1); font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #CBE6DF; }
.bullets { margin-top: 17px; display: flex; gap: 12px; font-size: 12px; color: #D8E7E3; }
.bullets span { padding: 7px 11px; border-radius: 99px; background: rgba(255,255,255,.09); }
.fab { position: absolute; right: 42px; bottom: 42px; display: flex; align-items: center; gap: 13px; }
.speech { padding: 12px 16px; border-radius: 14px 14px 4px 14px; background: #fff; color: #3B544D; font-size: 12px; box-shadow: 0 16px 36px -22px rgba(20,45,40,.45); border: 1px solid #DCE7E3; }
.orb { width: 68px; height: 68px; border-radius: 50%; background: linear-gradient(145deg, #2C8B8D, #1E5C67); color: #fff; display: flex; flex-direction: column; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; box-shadow: 0 16px 34px -12px rgba(27,82,82,.7); }
.orb small { font-size: 9px; font-weight: 500; opacity: .82; }
"""

WIDGET_HTML = """<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><style>__CSS__</style></head><body>
<div class="host">
  <aside class="side">
    <div class="logo"><i>E</i><span>教务管理系统</span></div>
    <div class="nav on">工作台</div><div class="nav">学员管理</div><div class="nav">排课课表</div><div class="nav">考勤与课时</div><div class="nav">审批中心</div><div class="nav">系统设置</div>
  </aside>
  <main class="main">
    <div class="top"><b>教务工作台</b><span>城东校区 · 演示账号</span></div>
    <div class="content">
      <div class="stats">
        <div class="stat"><small>在读学员</small><b>1,286</b></div>
        <div class="stat"><small>今日课次</small><b>42</b></div>
        <div class="stat"><small>待处理考勤</small><b>8</b></div>
        <div class="stat"><small>续费跟进</small><b>17</b></div>
      </div>
      <div class="panel"><h2>今日工作台</h2><div class="rows">
        <div class="row"><b>08:00</b><span>高二英语一对一</span><span>城东 A302</span><span>待考勤</span></div>
        <div class="row"><b>10:00</b><span>初一语文精品班</span><span>城西 B201</span><span>准备中</span></div>
        <div class="row"><b>14:00</b><span>初三数学一对一</span><span>城南 C108</span><span>已排课</span></div>
        <div class="row"><b>18:30</b><span>高一物理一对一</span><span>城东 A305</span><span>已排课</span></div>
      </div></div>
    </div>
  </main>
</div>
<div class="overlay">
  <div class="eyebrow">NGINX ZERO-TOUCH INJECTION</div>
  <h1>悬浮助手挂件演示</h1>
  <p>生产环境只需在现有教务后台的 Nginx 配置中加入一行 sub_filter 规则，无需修改原系统前后端源码，也不打断已有发布流程。</p>
  <div class="code">sub_filter '&lt;/body&gt;' '&lt;script src="/assistant-widget.js"&gt;&lt;/script&gt;&lt;/body&gt;';</div>
  <div class="bullets"><span>原系统零侵入</span><span>可拖拽悬浮入口</span><span>写回仍走人审闸门</span></div>
</div>
<div class="fab">
  <div class="speech">点我聊一聊，支持批量排课与教务查询</div>
  <div class="orb">教务 AI<small>在线助手</small></div>
</div>
</body></html>"""

POSTS_CSS = """
* { box-sizing: border-box; margin: 0; padding: 0; }
body { width: 1600px; height: 1000px; overflow: hidden; background: #F5F7FA; color: #1F2A37; font-family: 'Space Grotesk', 'PingFang SC', sans-serif; }
.topbar { height: 64px; background: #141D28; color: #D5DEE9; display: flex; align-items: center; padding: 0 28px; gap: 36px; }
.logo { font-size: 21px; font-weight: 700; color: #fff; }
.topbar nav { display: flex; gap: 28px; font-size: 14px; flex: 1; }
.topbar nav b { color: #fff; }
.meta { font-size: 12px; color: #91A2B3; }
.body { display: flex; height: 936px; }
.side { width: 210px; background: #fff; border-right: 1px solid #E5E9F0; padding: 20px 13px; }
.side div { padding: 12px 15px; border-radius: 8px; font-size: 14px; color: #4B5563; margin-bottom: 5px; }
.side .on { background: #E8F0FE; color: #1D4ED8; font-weight: 600; }
.main { flex: 1; padding: 24px 28px; }
.head { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 18px; }
.head h1 { font-size: 24px; }
.head p { margin-top: 6px; color: #7B8794; font-size: 13px; }
.filters { display: flex; gap: 10px; margin-bottom: 18px; }
.filters div { background: #fff; border: 1px solid #DFE5ED; border-radius: 8px; padding: 10px 14px; font-size: 13px; color: #657181; min-width: 170px; }
.btn { background: #1677FF; color: #fff; border: 0; border-radius: 8px; padding: 10px 16px; font-size: 13px; margin-left: auto; }
.table { background: #fff; border: 1px solid #E3E8EF; border-radius: 12px; overflow: hidden; }
table { width: 100%; border-collapse: collapse; font-size: 13px; }
th { text-align: left; background: #F8FAFC; padding: 13px 16px; color: #667383; font-weight: 500; border-bottom: 1px solid #E7ECF2; }
td { padding: 14px 16px; border-bottom: 1px solid #EEF2F6; color: #2E3C4A; }
.tag { display: inline-block; padding: 3px 9px; border-radius: 99px; background: #E6F6EE; color: #228253; font-size: 11px; }
.tag.gold { background: #FFF3E0; color: #B96A0D; }
.footer { margin-top: 15px; display: flex; justify-content: space-between; color: #73808E; font-size: 12px; }
"""

POSTS_HTML = """<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><style>__CSS__</style></head><body>
<div class="topbar"><div class="logo">AdOps Console</div><nav><span>Promotion</span><b>Posts</b><span>Creatives</span><span>Management</span><span>Tools</span></nav><div class="meta">脱敏演示数据</div></div>
<div class="body">
  <aside class="side"><div>Summary 总览</div><div class="on">Posts 授权内容</div><div>Meta</div><div>Google</div><div>TikTok</div><div>Apple</div></aside>
  <main class="main">
    <div class="head"><div><h1>Posts 授权内容管理</h1><p>达人授权帖子、状态跟踪与投放归因</p></div></div>
    <div class="filters"><div>Post ID：Search...</div><div>Influencer Name：Search...</div><div>Platform：全部</div><div>Status：全部</div><div class="btn">导出当前视图</div></div>
    <div class="table"><table>
      <thead><tr><th>Post ID</th><th>平台</th><th>达人名称</th><th>帖子链接</th><th>授权周期</th><th>Boost</th><th>站点</th><th>状态</th></tr></thead>
      <tbody>
        <tr><td>DEMO-10011</td><td>Meta</td><td>Creator Alpha</td><td>View post</td><td>2026-11-01 – 2027-01-31</td><td>Team A</td><td>DE</td><td><span class="tag">Active</span></td></tr>
        <tr><td>DEMO-10012</td><td>Meta</td><td>Studio Beta</td><td>View post</td><td>2026-11-08 – 2027-02-08</td><td>Team A</td><td>DE</td><td><span class="tag">Active</span></td></tr>
        <tr><td>DEMO-10013</td><td>TikTok</td><td>UGC Studio C</td><td>View post</td><td>2026-10-20 – 2027-01-20</td><td>Team B</td><td>NL</td><td><span class="tag">Active</span></td></tr>
        <tr><td>DEMO-10014</td><td>Meta</td><td>Media Partner D</td><td>View post</td><td>2026-12-01 – 2027-03-01</td><td>Team A</td><td>UK</td><td><span class="tag gold">待授权</span></td></tr>
        <tr><td>DEMO-10015</td><td>TikTok</td><td>Creator Echo</td><td>View post</td><td>2026-11-15 – 2027-02-15</td><td>Team B</td><td>FR</td><td><span class="tag">Active</span></td></tr>
        <tr><td>DEMO-10016</td><td>Meta</td><td>KOL Partner F</td><td>View post</td><td>2026-12-05 – 2027-03-05</td><td>Team C</td><td>DE</td><td><span class="tag">Active</span></td></tr>
        <tr><td>DEMO-10017</td><td>Meta</td><td>Creator Alpha</td><td>View post</td><td>2026-11-22 – 2027-01-22</td><td>Team A</td><td>UK</td><td><span class="tag">Active</span></td></tr>
        <tr><td>DEMO-10018</td><td>TikTok</td><td>Studio Beta</td><td>View post</td><td>2026-12-08 – 2027-02-08</td><td>Team B</td><td>NL</td><td><span class="tag gold">待发布</span></td></tr>
      </tbody>
    </table></div>
    <div class="footer"><span>共 8 条演示记录 · 所有账号、链接与编号均为虚构</span><span>20 / page</span></div>
  </main>
</div>
</body></html>"""

OG_ITEMS = [
    ("default.png", "李朝阳的个人作品集", "独立全栈工程师 · 四个真实项目的交付记录", "系统重构 · AI Agent 落地 · 小程序商城 · 跨媒体报表"),
    ("brand-mall.png", "品牌私域直营商城", "一套代码出小程序与 H5，把私域会员与企微运营串成闭环", "Spring Boot 3 · uni-app Vue 3 · 会员画像 · 企微联动"),
    ("academic-admin.png", "教务管理系统重构", "不停机、共数据库，把老教务系统逐模块升级为 Java 架构", "ThinkPHP → Spring Boot 3 · Vue 3 · 微信小程序"),
    ("academic-ai.png", "教务 AI 助手", "懂权限、会调工具，关键业务写入必须人审通过才落库", "Agent Harness · 批量排课冲突检测 · 防越权与评测"),
    ("ad-platform.png", "跨媒体广告投放管理平台", "四大海外渠道投放管理与高密度多维指标报表系统", "Meta · Google · TikTok · Apple · 参数化查询编译"),
]

OG_HTML = """
<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><style>
__CSS__
.page { width: 1200px; height: 630px; background: #152321; color: #F2F4F2; position: relative; overflow: hidden; padding: 68px 76px; display: flex; flex-direction: column; justify-content: space-between; }
.top { font-size: 22px; color: #B7C7C3; display: flex; align-items: center; gap: 14px; }
.dot { width: 12px; height: 12px; border-radius: 50%; background: #3D6BFF; }
h1 { font-size: 56px; line-height: 1.18; letter-spacing: -1.5px; max-width: 820px; color: #FFFFFF; font-weight: 700; position: relative; z-index: 2; }
.desc { font-size: 27px; line-height: 1.45; color: #C6D5D1; max-width: 780px; margin-top: 22px; position: relative; z-index: 2; }
.tags { font-size: 21px; color: #8DA6FF; position: relative; z-index: 2; }
svg.graph { position: absolute; right: -30px; top: 60px; width: 520px; height: 520px; opacity: .85; }
</style></head><body><div class="page">
  <div class="top"><span class="dot"></span><span>李朝阳 · 项目案例档案</span></div>
  <div>
    <h1>__TITLE__</h1>
    <div class="desc">__DESC__</div>
  </div>
  <div class="tags">__TAGS__</div>
  <svg class="graph" viewBox="0 0 520 520" fill="none">
    <path d="M60 150 H220 L300 230 H460" stroke="#2D4A46" stroke-width="2"/>
    <path d="M40 320 H190 L270 230" stroke="#2D4A46" stroke-width="2"/>
    <path d="M120 430 H310 L380 360 H480" stroke="#2D4A46" stroke-width="2"/>
    <path d="M220 150 L270 230 L310 360" stroke="#1F49E0" stroke-width="2.5" opacity="0.7"/>
    <rect x="36" y="126" width="92" height="48" rx="10" fill="#1C302D" stroke="#3A5A55"/>
    <rect x="250" y="206" width="108" height="48" rx="10" fill="#1F49E0"/>
    <rect x="370" y="336" width="98" height="48" rx="10" fill="#1C302D" stroke="#3A5A55"/>
    <circle cx="220" cy="150" r="7" fill="#4D7CFF"/>
    <circle cx="304" cy="230" r="6" fill="#FFFFFF"/>
    <circle cx="380" cy="360" r="7" fill="#4D7CFF"/>
  </svg>
</div></body></html>
"""


def main() -> None:
    shots = [
        ("phone-home.png", PHONE_HOME_HTML.replace("__CSS__", BASE_CSS + PHONE_PAGE_CSS), 390, 844, 2),
        ("phone-detail.png", PHONE_DETAIL_HTML.replace("__CSS__", BASE_CSS + PHONE_PAGE_CSS), 390, 844, 2),
        ("phone-gift.png", PHONE_GIFT_HTML.replace("__CSS__", BASE_CSS + PHONE_PAGE_CSS), 390, 844, 2),
        ("miniprogram-board.png", MINIPROGRAM_HTML, 1680, 1140, 2),
        ("admin-showcase.png", MALL_BOARD, 1600, 1000, 2),
        ("ad-board-showcase.png", AD_BOARD, 1600, 1000, 2),
        ("workbench.png", WORKBENCH_HTML.replace("__CSS__", BASE_CSS + WORKBENCH_CSS), 1600, 910, 2),
        ("widget.png", WIDGET_HTML.replace("__CSS__", BASE_CSS + WIDGET_CSS), 1600, 1000, 2),
        ("posts-masked.png", POSTS_HTML.replace("__CSS__", BASE_CSS + POSTS_CSS), 1600, 1000, 2),
    ]
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        for name, html, w, h, scale in shots:
            page = browser.new_page(viewport={"width": w, "height": h}, device_scale_factor=scale)
            page.set_content(html, wait_until="load")
            page.evaluate("() => document.fonts.ready")
            page.wait_for_timeout(250)
            page.screenshot(path=str(OUT_TMP / name))
            page.close()
            print("rendered", name)

        for fname, title, desc, tags in OG_ITEMS:
            html = (
                OG_HTML.replace("__CSS__", BASE_CSS)
                .replace("__TITLE__", title)
                .replace("__DESC__", desc)
                .replace("__TAGS__", tags)
            )
            page = browser.new_page(viewport={"width": 1200, "height": 630}, device_scale_factor=1)
            page.set_content(html, wait_until="load")
            page.evaluate("() => document.fonts.ready")
            page.screenshot(path=str(OUT_OG / fname))
            page.close()
            print("og", fname)
        browser.close()


if __name__ == "__main__":
    main()
