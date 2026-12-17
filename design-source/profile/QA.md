# 个人中心与助手输入更新（profile3）

Figma: c2NumavrKwYSx4DTF5lDoo。入口 169:63076；只读猫详情 169:64016。31 个页面/弹层、48 条源交互，图和连线见 map.json，逐页设计上下文保存在同目录 TSX。通过 build-profile.cjs 转成原生 DOM/CSS，运行不依赖 React。137 个不同的源素材全部存在本地，新增47个文件；浏览器逐页检查31页，图片加载失败为0。

## 实现与验证

- 一级频道仍共用原有登录注册、设备、场景、AI链路。绑定前（0）、绑定后仅设备和场景开放（1），个人中心业务只读；完成场景体验（2）后，五个业务入口可用。浏览器分别验证三个阶段的禁用/启用属性。
- 宝宝：选择家庭、填写预置资料、确认添加、查看吉吉信息、删除确认、返回原宝宝列表，最后返回个人中心。已实际完整点击验证。
- 家庭成员：切换至Lio的家庭、成员设置、修改爷爷为爸爸、确认、邀请二次确认、二维码邀请页、返回。已实际完整点击验证。
- 我的设备：AI玩具猫进入专用详情，只展示与滚动，唯一交互是返回我的设备。点击摸摸头保持当前页，返回成功。
- 帮助：设备分类、问题展开/收起、搜索预填、搜索结果及返回，已实际点击验证。
- 反馈：选择设备、确认、描述预填、添加两张图片、提交成功、返回个人中心，已实际完整点击验证。长内容内部滚动，标题和底部操作区固定。
- 固定视口375×812。首页Figma原框829高，底部沿用已确认的统一Tab导航；页面内容仍可内部滚动。
- 带过渡的源连线按源300ms执行淡出/淡入，抽屉轻微上移；无连线的入口保持展示。全局非交互区域点击仍使用550ms红色热区提示。

## 视觉检查和素材修正

导航箭头的源实例实际尺寸24×24、横向镜像，设计上下文未保留这两项，现补齐。首页顶部透明以露出源渐变，数字字重遵循Bold/Semibold。会员卡装饰复用项目已有的同源343×88背景，正文/标题仍是原生文字。各分支主要页面、弹层及只读猫详情已与设计截图比较；不宣称逐像素一致，字体沿用原项目本地字体与系统回退。

逐页资产检查中的b6474.svg对应Vector84：Figma几何311×0，opacity=0，absoluteRenderBounds=null，属于源不可见分隔层，保留为不可见。没有缺失可见资产。

## 源未连线的限制

我的设备列表、意见反馈页面和部分中间结果页的顶部返回，以及部分取消/确认按钮在当前源图没有连线，保持展示；只接通map.json已有连线。二维码与微信邀请仅演示，不发送消息或执行真实邀请。

## AI助手本次修改

- 根级AI背景固定在顶部，滚动层只承载对话；顶部119px保持固定。12页滚动351px后，背景仍是(0,0,375,812)，顶部仍是(0,0,375,119)。
- 11不提供原生输入，逐字显示预置问题；140ms后首字、85ms/字。显示期间page inert和aria-busy，发送禁用；完成后仍在11，唯一业务热区为发送。浏览器实际点击验证：半途文字“睡觉出汗多是”时点击发送不跳转，完成后文本完整且发送进入12。
- 11/17新发送区域均为x297、y398、56×56。17实际点击新增左上边缘(300,402)进入18，保留发送消息后逐渐回复的过渡。

## profile-fix1 validation

Dialog body now wraps at 255px with 21px line height. Both help screens render DeviceFilterTab instead of an unknown lowercase tag. The private cat detail blocks horizontal scrolling: a 200px left drag leaves scrollLeft and content x at zero. The device list back link now returns to profile. The description hotspot binds to its actual textarea component: scrolling 217px moves its top from 599px to 382px while retaining 343x97 dimensions; clicking that new position advances correctly. All changes were checked in the browser.
