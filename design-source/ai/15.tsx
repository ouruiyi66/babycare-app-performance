const assetPathPrefix = "https://www.figma.com/api/mcp/asset/de050c95-b497-4efc-a7ea-c3e9fc6ee094";
const imgProperty1 = `${assetPathPrefix}/fc5ef.svg`;
const imgProperty1Ai = `${assetPathPrefix}/dacbb.svg`;
const imgProperty1Ai1 = `${assetPathPrefix}/619b7.svg`;
const imgComponent2Variant4 = `${assetPathPrefix}/4b50c.svg`;
const imgGroup2053140022 = `${assetPathPrefix}/6af2d.svg`;
const imgProperty2 = `${assetPathPrefix}/57222.svg`;
const imgBorderStroke = `${assetPathPrefix}/5f32e.svg`;
const imgCap = `${assetPathPrefix}/7de07.svg`;
const imgCapacity = `${assetPathPrefix}/7ca4e.svg`;
const imgWifi = `${assetPathPrefix}/e5cf7.svg`;
const imgCellularConnection = `${assetPathPrefix}/ed7f6.svg`;
const imgTime = `${assetPathPrefix}/d4080.svg`;
const imgAi = `${assetPathPrefix}/6200f.svg`;
const imgIcon16Px = `${assetPathPrefix}/b805e.svg`;
const imgIcon24Px = `${assetPathPrefix}/2dde9.svg`;
const imgProperty3 = `${assetPathPrefix}/e631c.svg`;
const imgGroup2053140483 = `${assetPathPrefix}/c1ff9.svg`;
const imgGroup2053140602 = `${assetPathPrefix}/af2f9.svg`;
const imgImage6346677 = `${assetPathPrefix}/437cf.png`;
const imgImage6346678 = `${assetPathPrefix}/a4e87.png`;
const imgRectangle346242122 = `${assetPathPrefix}/f0a31.png`;
const imgRectangle346242124 = `${assetPathPrefix}/8f590.png`;
const imgRectangle346242123 = `${assetPathPrefix}/c6ae6.png`;
const imgRectangle346242125 = `${assetPathPrefix}/b6204.png`;
const imgRectangle346242126 = `${assetPathPrefix}/946f5.png`;
const imgRectangle346242127 = `${assetPathPrefix}/64a37.png`;
const imgRectangle346242128 = `${assetPathPrefix}/86b34.png`;
const imgRectangle346242129 = `${assetPathPrefix}/a4c6a.png`;
const imgRectangle346242130 = `${assetPathPrefix}/83d93.png`;
const imgRectangle346242131 = `${assetPathPrefix}/e9462.png`;
const imgRectangle346242132 = `${assetPathPrefix}/ac906.png`;
const imgRectangle346242133 = `${assetPathPrefix}/5a8ac.png`;
const imgRectangle346242134 = `${assetPathPrefix}/8cfba.png`;
const imgRectangle346242135 = `${assetPathPrefix}/66d0a.png`;
const imgRectangle346242136 = `${assetPathPrefix}/ca87e.png`;
const imgRectangle346242137 = `${assetPathPrefix}/8bc21.png`;
const imgRectangle346242138 = `${assetPathPrefix}/34e18.png`;
const imgRectangle346242139 = `${assetPathPrefix}/94d43.png`;
const imgRectangle346242140 = `${assetPathPrefix}/801cb.png`;
const imgRectangle346242141 = `${assetPathPrefix}/e275b.png`;
const imgRectangle346242142 = `${assetPathPrefix}/6dc05.png`;
const imgRectangle346242143 = `${assetPathPrefix}/591ae.png`;
const imgRectangle346242144 = `${assetPathPrefix}/2b6ff.png`;
const imgRectangle346242145 = `${assetPathPrefix}/97289.png`;
const imgRectangle346242146 = `${assetPathPrefix}/70f01.png`;
const imgIcon16Px1 = `${assetPathPrefix}/ba607.svg`;
const imgVector48 = `${assetPathPrefix}/e13f5.svg`;
const imgVector45 = `${assetPathPrefix}/498c5.svg`;
const imgIcon24Px1 = `${assetPathPrefix}/a5593.svg`;
const imgEllipse251434 = `${assetPathPrefix}/fbef4.svg`;
const imgEllipse251433 = `${assetPathPrefix}/63d16.svg`;
const imgIcon28 = `${assetPathPrefix}/c3a87.svg`;
const imgIcon16PxSelect = `${assetPathPrefix}/db424.svg`;
const imgVector49 = `${assetPathPrefix}/03996.svg`;
const imgIcon16PxSelect1 = `${assetPathPrefix}/559d7.svg`;

type Icon24PxProps = {
  className?: string;
  property1?: "关闭" | "ai-历史对话及管理侧边栏" | "ai-新建对话";
};

function Icon24Px({ className, property1 = "ai-历史对话及管理侧边栏" }: Icon24PxProps) {
  const isAi = property1 === "ai-历史对话及管理侧边栏";
  const isAi1 = property1 === "ai-新建对话";
  return (
    <div className={className || "relative size-[24px]"} id={isAi1 ? "node-1_220" : isAi ? "node-1_215" : "node-1_212"}>
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={isAi1 ? imgProperty1Ai1 : isAi ? imgProperty1Ai : imgProperty1} />
    </div>
  );
}

function Icon20Px({ className }: { className?: string }) {
  return (
    <div className={className || "border-0 border-[rgba(17,17,17,0.3)] border-solid content-stretch flex flex-col gap-[10px] h-[20px] items-center justify-center relative"} data-node-id="117:35265" data-name="icon_20px/选择图片数量">
      <div className="bg-[#e10042] content-stretch flex flex-col h-[20px] items-center justify-center min-w-[20px] px-[6px] relative rounded-[12px] shrink-0 w-full" data-node-id="117:35266">
        <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="117:35267">
          1
        </p>
      </div>
    </div>
  );
}

type Icon32PxProps = {
  className?: string;
  property1?: "相册";
};

function Icon32Px({ className, property1 = "相册" }: Icon32PxProps) {
  return (
    <div className={className || "overflow-clip relative size-[32px]"} data-node-id="117:35184">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[24px] top-1/2" data-node-id="117:35185" data-name="Component 2/Variant4">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent2Variant4} />
      </div>
    </div>
  );
}

function Component({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[24px]"} data-node-id="117:35141" data-name="拍照">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[18px] left-1/2 top-1/2 w-[20px]" data-node-id="117:35142">
        <div className="absolute inset-[-5.56%_-5%]">
          <img alt="" className="block max-w-none size-full" src={imgGroup2053140022} />
        </div>
      </div>
    </div>
  );
}

type Icon28Props = {
  className?: string;
  property1?: "语音";
};

function Icon28({ className, property1 = "语音" }: Icon28Props) {
  return (
    <div className={className || "relative size-[28px]"} data-node-id="1:3118">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgProperty2} />
    </div>
  );
}

type Component1Props = {
  className?: string;
  propValue?: "light";
  propValue1?: "无icon";
  propValue2?: "无标题";
  propValue3?: "无icon";
};

function Component1({ className, propValue = "light", propValue1 = "无icon", propValue2 = "无标题", propValue3 = "无icon" }: Component1Props) {
  return (
    <div className={className || "content-stretch flex flex-col items-start relative w-[375px]"} data-node-id="1:590">
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="1:591">
        <div className="h-[44px] relative shrink-0 w-full" data-node-id="1:592" data-name="➤Status Bar">
          <div className="absolute contents right-[24px] top-[17px]" data-node-id="1:593" data-name="Battery">
            <div className="absolute h-[11px] right-[26px] top-[17px] w-[22px]" data-node-id="1:594" data-name="Border (Stroke)">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBorderStroke} />
            </div>
            <div className="absolute h-[4px] right-[24px] top-[21px] w-px" data-node-id="1:595" data-name="Cap">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCap} />
            </div>
            <div className="absolute h-[7px] right-[28px] top-[19px] w-[18px]" data-node-id="1:596" data-name="Capacity">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCapacity} />
            </div>
          </div>
          <div className="absolute h-[11px] right-[53px] top-[17px] w-[15px]" data-node-id="1:597" data-name="Wifi">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWifi} />
          </div>
          <div className="absolute h-[11px] right-[73px] top-[18px] w-[17px]" data-node-id="1:598" data-name="Cellular Connection">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCellularConnection} />
          </div>
          <div className="absolute inset-[32.18%_82.4%_24.14%_3.2%] overflow-clip" data-node-id="1:599" data-name="Time Style">
            <div className="-translate-y-1/2 absolute h-[11px] left-[12px] right-[14px] top-[calc(50%-1.11px)]" data-node-id="1:600" data-name="Time">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTime} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Ai({ className }: { className?: string }) {
  return (
    <div className={className || "h-[812px] relative w-[375px]"} data-node-id="1:3110" data-name="AI背景">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAi} />
    </div>
  );
}

type Ai1Props = {
  className?: string;
  property1?: "上滑";
  propValue?: "light";
};

function Ai1({ className, property1 = "上滑", propValue = "light" }: Ai1Props) {
  return (
    <div className={className || "h-[119px] overflow-clip relative w-[375px]"} data-node-id="1:3425">
      <Ai className="-translate-x-1/2 absolute h-[812px] left-1/2 top-0 w-[375px]" />
      <div className="absolute content-stretch flex gap-[20px] items-center left-[179px] top-[65px]" data-node-id="1:3442">
        <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-node-id="1:3443">
          <div className="h-[46px] relative shrink-0 w-[62px]" data-node-id="1:3444" data-name="btn">
            <div className="absolute bg-[rgba(255,255,255,0.6)] inset-0 rounded-[24px]" data-node-id="1:3445" data-name="background" />
            <Icon24Px className="absolute left-[19px] size-[24px] top-[11px]" />
          </div>
          <div className="h-[46px] relative shrink-0 w-[62px]" data-node-id="1:3447" data-name="btn">
            <div className="absolute bg-[rgba(255,255,255,0.6)] inset-0 rounded-[24px]" data-node-id="1:3448" data-name="background" />
            <Icon24Px className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[24px] top-1/2" property1="ai-新建对话" />
          </div>
        </div>
        <Icon24Px className="relative shrink-0 size-[24px]" property1="关闭" />
      </div>
      <Component1 className="-translate-x-1/2 absolute content-stretch flex flex-col items-start left-1/2 top-0 w-[375px]" />
    </div>
  );
}

function Icon16Px({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[16px]"} data-node-id="1:1717" data-name="icon_16px/四角星">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16Px} />
    </div>
  );
}

type Ai2Props = {
  className?: string;
  property1?: "light";
};

function Ai2({ className, property1 = "light" }: Ai2Props) {
  return (
    <div className={className || "bg-white border border-solid border-white content-stretch flex flex-col items-start pl-[12px] pr-[8px] py-[8px] relative rounded-[100px]"} data-node-id="117:35129">
      <div className="backdrop-blur-[10px] content-stretch flex gap-[12px] items-center relative shrink-0" data-node-id="117:35130" data-name="AI_list">
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="117:35131" data-name="content">
          <Icon16Px className="relative shrink-0 size-[16px]" />
          <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] max-w-[261px] not-italic relative shrink-0 text-[#666] text-[14px] whitespace-nowrap" data-node-id="117:35133">
            想添加一台设备
          </p>
        </div>
        <div className="relative shrink-0 size-[20px]" data-node-id="117:35134" data-name="icon_24px/箭头">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Px} />
        </div>
      </div>
    </div>
  );
}

type Icon20Px1Props = {
  className?: string;
  property1?: "赞" | "踩";
};

function Icon20Px1({ className, property1 = "赞" }: Icon20Px1Props) {
  const is = property1 === "踩";
  return (
    <div className={className || `relative size-[20px] ${is ? "overflow-clip" : ""}`} id={is ? "node-117_35120" : "node-117_35114"}>
      {property1 === "赞" && <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgProperty3} />}
      {is && (
        <div className="absolute flex inset-[15%_13.73%_10%_13.46%] items-center justify-center" data-node-id="117:35121" style={{ containerType: "size" }}>
          <div className="-rotate-180 -scale-x-100 flex-none h-[100cqh] w-[100cqw]">
            <div className="relative size-full">
              <div className="absolute inset-[-3.34%_-5.15%_-5%_-5.15%]">
                <img alt="" className="block max-w-none size-full" src={imgGroup2053140483} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Icon16Px1({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[16px]"} data-node-id="52:16824" data-name="icon_16px/切换">
      <div className="absolute h-[11px] left-[1.8px] top-[2.5px] w-[12.4px]" data-node-id="52:16838">
        <div className="absolute inset-[-3.98%_0]">
          <img alt="" className="block max-w-none size-full" src={imgGroup2053140602} />
        </div>
      </div>
    </div>
  );
}

export default function Component15() {
  return (
    <div className="bg-[#f7f7f7] relative size-full" data-node-id="131:41071" data-name="15">
      <Ai className="-translate-x-1/2 absolute h-[812px] left-1/2 top-0 w-[375px]" />
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['PingFang_SC:Regular'] leading-[1.5] left-[187.5px] not-italic text-[#999] text-[12px] text-center top-[-387px] w-[343px]" data-node-id="131:41073">
        9:41
      </p>
      <div className="absolute bg-[rgba(255,255,255,0.9)] content-stretch flex items-start left-[167px] p-[16px] rounded-bl-[24px] rounded-br-[24px] rounded-tl-[24px] rounded-tr-[4px] top-[-349px]" data-node-id="131:41074">
        <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#506083] text-[16px] whitespace-nowrap" data-node-id="131:41075">
          睡觉出汗多是缺钙吗？
        </p>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[16px] top-[-277px] w-[343px]" data-node-id="131:41076">
        <div className="border border-solid border-white content-stretch flex flex-col gap-[20px] items-center p-[16px] relative rounded-bl-[24px] rounded-br-[24px] rounded-tl-[4px] rounded-tr-[24px] shadow-[0px_8px_15px_0px_rgba(0,0,0,0.02)] shrink-0 w-full" data-node-id="131:41077" style={{ backgroundImage: "linear-gradient(97.87246121286596deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.5) 100%)" }}>
          <div className="content-stretch flex flex-col gap-[28px] items-start relative shrink-0" data-node-id="131:41078">
            <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="131:41079">
              <div className="relative shrink-0 size-[16px]" data-node-id="131:41080" data-name="icon_16px/进度大">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16Px1} />
              </div>
              <div className="content-stretch flex items-center justify-center pb-px relative shrink-0" data-node-id="131:41081">
                <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="131:41082">
                  已完成思考
                </p>
              </div>
              <div className="relative shrink-0 size-[16px]" data-node-id="131:41083" data-name="icon_16px/arrow&复制icon">
                <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[5px] items-center justify-center left-[calc(50%+0.29px)] top-1/2 w-[11px]" data-node-id="I131:41083;625:27636">
                  <div className="-rotate-90 -scale-y-100 flex-none">
                    <div className="h-[11px] relative w-[5px]">
                      <div className="absolute inset-[-3.67%_-8.88%_-3.67%_-4.97%]">
                        <img alt="" className="block max-w-none size-full" src={imgVector48} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-node-id="131:41084">
              <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="131:41085">
                <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#999] text-[12px] whitespace-nowrap" data-node-id="131:41086">
                  <p className="leading-[1.5]">结合</p>
                </div>
                <div className="bg-white content-stretch flex gap-[8px] items-center pl-[4px] pr-[8px] py-[4px] relative rounded-[18px] shrink-0" data-node-id="131:41087">
                  <div className="border border-solid border-white relative rounded-[122.5px] shrink-0 size-[18px]" data-node-id="131:41088" data-name="image 6346677">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[122.5px]">
                      <div className="absolute inset-0 overflow-hidden rounded-[122.5px]">
                        <img alt="" className="absolute h-[107.66%] left-[-6.54%] max-w-none top-[-4.84%] w-[113.9%]" src={imgImage6346677} />
                      </div>
                      <div className="absolute inset-0 overflow-hidden rounded-[122.5px]">
                        <img alt="" className="absolute left-[-20.64%] max-w-none size-[140.55%] top-[-7.85%]" src={imgImage6346678} />
                      </div>
                    </div>
                  </div>
                  <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="131:41089">
                    <p className="leading-[1.5]">小壳宝宝宝</p>
                  </div>
                  <Icon16Px1 className="relative shrink-0 size-[16px]" />
                </div>
                <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#999] text-[12px] whitespace-nowrap" data-node-id="131:41091">
                  <p className="leading-[1.5]">个性化数据思考</p>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col font-['PingFang_SC:Regular'] gap-[12px] items-start not-italic relative shrink-0 text-[16px]" data-node-id="131:41092">
                <p className="leading-[1.5] relative shrink-0 text-[#111] text-justify w-[311px]" data-node-id="131:41093">
                  1 岁宝宝睡觉出汗多，大多不是缺钙，最常见是捂热和生理特点导致。
                </p>
                <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-node-id="131:41094">
                  <p className="leading-[1.5] relative shrink-0 text-[#111] whitespace-nowrap" data-node-id="131:41095">
                    正常生理性出汗（占绝大多数）
                  </p>
                  <div className="leading-[0] relative shrink-0 text-[#666] text-justify w-[311px]" data-node-id="131:41096">
                    <p className="leading-[1.5] mb-0">1 岁宝宝代谢旺盛、体温调节能力还弱，入睡后的前 1～2 小时出汗最明显（上半夜），后半夜慢慢不出汗，宝宝睡得安稳、精神好。</p>
                    <ul className="list-disc">
                      <li className="mb-0 ms-[24px]">
                        <span className="leading-[1.5]">诱因：睡袋太厚、被子多、房间闷、睡前疯玩、睡前喝奶</span>
                      </li>
                      <li className="ms-[24px]">
                        <span className="leading-[1.5]">判断冷热：摸后颈后背，温热干爽正好；潮湿发烫就是穿盖多了。手脚凉是正常现象，别用手脚判断冷热。</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="131:41097">
            <div className="h-0 relative shrink-0 w-[311.003px]" data-node-id="131:41098">
              <div className="absolute inset-[-0.25px_0]">
                <img alt="" className="block max-w-none size-full" src={imgVector45} />
              </div>
            </div>
            <div className="content-stretch flex gap-[20px] items-center justify-end relative shrink-0 w-full" data-node-id="131:41099">
              <Icon20Px1 className="relative shrink-0 size-[20px]" />
              <Icon20Px1 className="overflow-clip relative shrink-0 size-[20px]" property1="踩" />
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[272px]" data-node-id="131:41102">
          <Ai2 className="bg-white border border-solid border-white content-stretch flex flex-col items-start pl-[12px] pr-[8px] py-[8px] relative rounded-[100px] shrink-0" />
          <div className="bg-white border border-solid border-white content-stretch flex flex-col items-start pl-[12px] pr-[8px] py-[8px] relative rounded-[100px] shrink-0" data-node-id="131:41104" data-name="AI 关联追问">
            <div className="backdrop-blur-[10px] content-stretch flex gap-[12px] items-center relative shrink-0" data-node-id="I131:41104;4450:172762" data-name="AI_list">
              <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="I131:41104;4450:172763" data-name="content">
                <Icon16Px className="relative shrink-0 size-[16px]" />
                <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] max-w-[261px] not-italic relative shrink-0 text-[#666] text-[14px] whitespace-nowrap" data-node-id="I131:41104;4450:172765">
                  创建宝宝档案
                </p>
              </div>
              <div className="relative shrink-0 size-[20px]" data-node-id="I131:41104;4450:172766" data-name="icon_24px/箭头">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Px1} />
              </div>
            </div>
          </div>
          <div className="bg-white border border-solid border-white content-stretch flex flex-col items-start pl-[12px] pr-[8px] py-[8px] relative rounded-[100px] shrink-0" data-node-id="131:41105" data-name="AI 关联追问">
            <div className="backdrop-blur-[10px] content-stretch flex gap-[12px] items-center relative shrink-0" data-node-id="I131:41105;4450:172762" data-name="AI_list">
              <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="I131:41105;4450:172763" data-name="content">
                <Icon16Px className="relative shrink-0 size-[16px]" />
                <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] max-w-[261px] not-italic relative shrink-0 text-[#666] text-[14px] whitespace-nowrap" data-node-id="I131:41105;4450:172765">
                  想体验更多产品
                </p>
              </div>
              <div className="relative shrink-0 size-[20px]" data-node-id="I131:41105;4450:172766" data-name="icon_24px/箭头">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Px1} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <Ai1 className="-translate-x-1/2 absolute h-[119px] left-1/2 overflow-clip top-0 w-[375px]" />
      <div className="absolute h-[422px] left-0 overflow-clip top-[390px] w-[375px]" data-node-id="131:41107">
        <div className="absolute h-[152px] left-[-17px] top-[42px] w-[405px]" data-node-id="131:41109">
          <div className="absolute inset-[-65.79%_-24.69%]">
            <img alt="" className="block max-w-none size-full" src={imgEllipse251434} />
          </div>
        </div>
        <div className="absolute h-[58px] left-[-17px] top-[34px] w-[405px]" data-node-id="131:41110">
          <div className="absolute inset-[-120.69%_-17.28%]">
            <img alt="" className="block max-w-none size-full" src={imgEllipse251433} />
          </div>
        </div>
        <div className="-translate-x-1/2 absolute bottom-[-16px] content-stretch flex flex-col items-start left-1/2 pt-[24px] w-[375px]" data-node-id="131:41111" data-name="ai-语音">
          <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0 w-[375px]" data-node-id="131:41112">
            <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="131:41113">
              <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[275px] mt-0 place-items-start relative row-1" data-node-id="131:41114">
                <div className="col-1 flex items-center justify-center ml-0 mt-0 relative row-1 size-[60px]" data-node-id="131:41116">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="bg-white relative rounded-[48px] shadow-[0px_20px_30px_0px_rgba(0,0,0,0.03)] size-[60px]" data-name="底色" />
                  </div>
                </div>
                <div className="col-1 flex items-center justify-center ml-0 mt-0 relative row-1 size-[60px]" data-node-id="131:41117">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="border-[#a6ccfe] border-[1.6px] border-solid relative rounded-[32px] size-[60px]" data-name="描边" />
                  </div>
                </div>
                <Icon28 className="col-1 ml-[16px] mt-[16px] relative row-1 size-[28px]" />
              </div>
              <div className="bg-white col-1 h-[60px] ml-0 mt-0 relative rounded-[48px] row-1 shadow-[0px_20px_30px_0px_rgba(0,0,0,0.03)] w-[259px]" data-node-id="131:41119" data-name="底色" />
              <div className="border-[#a6ccfe] border-[1.6px] border-solid col-1 h-[60px] ml-0 mt-0 relative rounded-[32px] row-1 w-[259px]" data-node-id="131:41120" data-name="描边" />
              <div className="col-1 content-stretch flex gap-[12px] items-center ml-[12px] mt-[12px] relative row-1" data-node-id="131:41121">
                <div className="flex items-center justify-center relative shrink-0" data-node-id="131:41122">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="overflow-clip relative rounded-[49.5px] size-[36px]" data-name="icon_36px添加">
                      <div className="absolute flex items-center justify-center left-0 size-[36px] top-0" data-node-id="131:41123">
                        <div className="-scale-y-100 flex-none rotate-180">
                          <div className="bg-black relative rounded-[18px] size-[36px]" />
                        </div>
                      </div>
                      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-1/2 size-[28px] top-1/2" data-node-id="131:41124">
                        <div className="-scale-y-100 flex-none rotate-180">
                          <div className="relative size-[28px]" data-name="icon_28">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon28} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#999] text-[16px] whitespace-nowrap" data-node-id="131:41125">
                  <p className="leading-[1.5]">想聊什么都可以和我说～</p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-node-id="131:41126">
              <div className="content-stretch flex gap-[13px] items-start relative shrink-0" data-node-id="131:41127">
                <div className="h-[77px] relative rounded-[24px] shrink-0 w-[161px]" data-node-id="131:41128">
                  <div className="absolute bg-[rgba(255,255,255,0.9)] h-[77px] left-0 rounded-[24px] shadow-[0px_5px_12px_0px_rgba(0,0,0,0.03)] top-0 w-[161px]" data-node-id="131:41129" />
                  <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4px] items-center left-[56px] top-1/2 w-[50px]" data-node-id="131:41130">
                    <Component className="relative shrink-0 size-[24px]" />
                    <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#111] text-[14px] text-center w-[min-content]" data-node-id="131:41136">
                      拍照
                    </p>
                  </div>
                </div>
                <div className="h-[77px] relative rounded-[24px] shrink-0 w-[161px]" data-node-id="131:41137">
                  <div className="absolute bg-[rgba(255,255,255,0.9)] h-[77px] left-0 rounded-[24px] shadow-[0px_5px_12px_0px_rgba(0,0,0,0.03)] top-0 w-[161px]" data-node-id="131:41138" />
                  <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4px] items-center left-[56px] top-1/2 w-[50px]" data-node-id="131:41139">
                    <Icon32Px className="overflow-clip relative shrink-0 size-[32px]" />
                    <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#111] text-[14px] text-center w-[min-content]" data-node-id="131:41145">
                      相册
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="131:41146">
                <div className="content-stretch flex flex-col gap-[9px] items-start relative shrink-0" data-node-id="131:41147">
                  <div className="content-stretch flex gap-[9px] items-center relative shrink-0" data-node-id="131:41148">
                    <div className="relative rounded-[12px] shrink-0 size-[77px]" data-node-id="131:41149">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242122} />
                    </div>
                    <div className="relative rounded-[12px] shrink-0 size-[77px]" data-node-id="131:41150">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242124} />
                    </div>
                    <div className="relative rounded-[12px] shrink-0 size-[77px]" data-node-id="131:41151">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242123} />
                    </div>
                    <div className="relative rounded-[12px] shrink-0 size-[77px]" data-node-id="131:41152">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242125} />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[9px] items-center relative shrink-0" data-node-id="131:41153">
                    <div className="relative rounded-[12px] shrink-0 size-[77px]" data-node-id="131:41154">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242126} />
                    </div>
                    <div className="relative rounded-[12px] shrink-0 size-[77px]" data-node-id="131:41155">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242127} />
                    </div>
                    <div className="relative rounded-[12px] shrink-0 size-[77px]" data-node-id="131:41156">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242128} />
                    </div>
                    <div className="relative rounded-[12px] shrink-0 size-[77px]" data-node-id="131:41157">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242129} />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[9px] items-center relative shrink-0" data-node-id="131:41158">
                    <div className="relative rounded-[12px] shrink-0 size-[77px]" data-node-id="131:41159">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242130} />
                    </div>
                    <div className="relative rounded-[12px] shrink-0 size-[77px]" data-node-id="131:41160">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242131} />
                    </div>
                    <div className="relative rounded-[12px] shrink-0 size-[77px]" data-node-id="131:41161">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242132} />
                    </div>
                    <div className="relative rounded-[12px] shrink-0 size-[77px]" data-node-id="131:41162">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242133} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[red] h-[77px] left-[194px] opacity-20 top-[490px] w-[161px]" data-node-id="131:41163" />
      <div className="absolute bg-[rgba(0,0,0,0.6)] h-[812px] left-0 top-0 w-[375px]" data-node-id="131:41164" />
      <div className="absolute h-[756px] left-0 overflow-clip top-[56px] w-[375px]" data-node-id="131:41165">
        <div className="-translate-x-1/2 absolute flex h-[768px] items-center justify-center left-1/2 top-0 w-[375px]" data-node-id="131:41166">
          <div className="-scale-y-100 flex-none">
            <div className="bg-white h-[768px] relative rounded-bl-[24px] rounded-br-[24px] w-[375px]" />
          </div>
        </div>
        <div className="absolute content-stretch flex flex-col gap-[9px] items-start left-[20px] top-[64px]" data-node-id="131:41167">
          <div className="content-stretch flex gap-[9px] items-center relative shrink-0" data-node-id="131:41168">
            <div className="relative shrink-0 size-[77px]" data-node-id="131:41169">
              <div className="absolute left-0 rounded-[12px] size-[77px] top-0" data-node-id="131:41170">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242134} />
              </div>
            </div>
            <div className="relative shrink-0 size-[77px]" data-node-id="131:41171">
              <div className="absolute left-0 rounded-[12px] size-[77px] top-0" data-node-id="131:41172">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242135} />
              </div>
              <div className="absolute left-[53px] size-[20px] top-[4px]" data-node-id="131:41173" data-name="icon_16px/select">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
              </div>
            </div>
            <div className="relative shrink-0 size-[77px]" data-node-id="131:41174">
              <div className="absolute left-0 rounded-[12px] size-[77px] top-0" data-node-id="131:41175">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242134} />
              </div>
              <div className="absolute left-[53px] size-[20px] top-[4px]" data-node-id="131:41176" data-name="icon_16px/select">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
              </div>
            </div>
            <div className="relative shrink-0 size-[77px]" data-node-id="131:41177">
              <div className="absolute left-0 rounded-[12px] size-[77px] top-0" data-node-id="131:41178">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242136} />
              </div>
              <div className="absolute left-[53px] size-[20px] top-[4px]" data-node-id="131:41179" data-name="icon_16px/select">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[9px] items-center relative shrink-0" data-node-id="131:41180">
            <div className="relative shrink-0 size-[77px]" data-node-id="131:41181">
              <div className="absolute left-0 rounded-[12px] size-[77px] top-0" data-node-id="131:41182">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242137} />
              </div>
              <div className="absolute left-[53px] size-[20px] top-[4px]" data-node-id="131:41183" data-name="icon_16px/select">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
              </div>
            </div>
            <div className="relative shrink-0 size-[77px]" data-node-id="131:41184">
              <div className="absolute left-0 rounded-[12px] size-[77px] top-0" data-node-id="131:41185">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242127} />
              </div>
              <div className="absolute left-[53px] size-[20px] top-[4px]" data-node-id="131:41186" data-name="icon_16px/select">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
              </div>
            </div>
            <div className="relative shrink-0 size-[77px]" data-node-id="131:41187">
              <div className="absolute left-0 rounded-[12px] size-[77px] top-0" data-node-id="131:41188">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242128} />
              </div>
              <div className="absolute left-[53px] size-[20px] top-[4px]" data-node-id="131:41189" data-name="icon_16px/select">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
              </div>
            </div>
            <div className="relative shrink-0 size-[77px]" data-node-id="131:41190">
              <div className="absolute left-0 rounded-[12px] size-[77px] top-0" data-node-id="131:41191">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242129} />
              </div>
              <div className="absolute left-[53px] size-[20px] top-[4px]" data-node-id="131:41192" data-name="icon_16px/select">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[9px] items-center relative shrink-0" data-node-id="131:41193">
            <div className="relative shrink-0 size-[77px]" data-node-id="131:41194">
              <div className="absolute left-0 rounded-[12px] size-[77px] top-0" data-node-id="131:41195">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242130} />
              </div>
              <div className="absolute left-[53px] size-[20px] top-[4px]" data-node-id="131:41196" data-name="icon_16px/select">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
              </div>
            </div>
            <div className="relative shrink-0 size-[77px]" data-node-id="131:41197">
              <div className="absolute left-0 rounded-[12px] size-[77px] top-0" data-node-id="131:41198">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242131} />
              </div>
              <div className="absolute left-[53px] size-[20px] top-[4px]" data-node-id="131:41199" data-name="icon_16px/select">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
              </div>
            </div>
            <div className="relative shrink-0 size-[77px]" data-node-id="131:41200">
              <div className="absolute left-0 rounded-[12px] size-[77px] top-0" data-node-id="131:41201">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242132} />
              </div>
              <div className="absolute left-[53px] size-[20px] top-[4px]" data-node-id="131:41202" data-name="icon_16px/select">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
              </div>
            </div>
            <div className="relative shrink-0 size-[77px]" data-node-id="131:41203">
              <div className="absolute left-0 rounded-[12px] size-[77px] top-0" data-node-id="131:41204">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242133} />
              </div>
              <div className="absolute left-[53px] size-[20px] top-[4px]" data-node-id="131:41205" data-name="icon_16px/select">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[9px] items-center relative shrink-0" data-node-id="131:41206">
            <div className="relative shrink-0 size-[77px]" data-node-id="131:41207">
              <div className="absolute left-0 rounded-[12px] size-[77px] top-0" data-node-id="131:41208">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242134} />
              </div>
              <div className="absolute left-[53px] size-[20px] top-[4px]" data-node-id="131:41209" data-name="icon_16px/select">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
              </div>
            </div>
            <div className="relative shrink-0 size-[77px]" data-node-id="131:41210">
              <div className="absolute left-0 rounded-[12px] size-[77px] top-0" data-node-id="131:41211">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242135} />
              </div>
              <div className="absolute left-[53px] size-[20px] top-[4px]" data-node-id="131:41212" data-name="icon_16px/select">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
              </div>
            </div>
            <div className="relative shrink-0 size-[77px]" data-node-id="131:41213">
              <div className="absolute left-0 rounded-[12px] size-[77px] top-0" data-node-id="131:41214">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242134} />
              </div>
              <div className="absolute left-[53px] size-[20px] top-[4px]" data-node-id="131:41215" data-name="icon_16px/select">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
              </div>
            </div>
            <div className="relative shrink-0 size-[77px]" data-node-id="131:41216">
              <div className="absolute left-0 rounded-[12px] size-[77px] top-0" data-node-id="131:41217">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242136} />
              </div>
              <div className="absolute left-[53px] size-[20px] top-[4px]" data-node-id="131:41218" data-name="icon_16px/select">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[9px] items-center relative shrink-0" data-node-id="131:41219">
            <div className="relative shrink-0 size-[77px]" data-node-id="131:41220">
              <div className="absolute left-0 rounded-[12px] size-[77px] top-0" data-node-id="131:41221">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242137} />
              </div>
              <div className="absolute left-[53px] size-[20px] top-[4px]" data-node-id="131:41222" data-name="icon_16px/select">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
              </div>
            </div>
            <div className="relative shrink-0 size-[77px]" data-node-id="131:41223">
              <div className="absolute left-0 rounded-[12px] size-[77px] top-0" data-node-id="131:41224">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242138} />
              </div>
              <div className="absolute left-[53px] size-[20px] top-[4px]" data-node-id="131:41225" data-name="icon_16px/select">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
              </div>
            </div>
            <div className="relative shrink-0 size-[77px]" data-node-id="131:41226">
              <div className="absolute left-0 rounded-[12px] size-[77px] top-0" data-node-id="131:41227">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242139} />
              </div>
              <div className="absolute left-[53px] size-[20px] top-[4px]" data-node-id="131:41228" data-name="icon_16px/select">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
              </div>
            </div>
            <div className="relative shrink-0 size-[77px]" data-node-id="131:41229">
              <div className="absolute left-0 rounded-[12px] size-[77px] top-0" data-node-id="131:41230">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242140} />
              </div>
              <div className="absolute bg-black left-0 opacity-30 rounded-[12px] size-[77px] top-0" data-node-id="131:41231" />
              <Icon20Px className="absolute border-0 border-[rgba(17,17,17,0.3)] border-solid content-stretch flex flex-col gap-[10px] h-[20px] items-center justify-center left-[53px] top-[4px]" />
            </div>
          </div>
          <div className="content-stretch flex gap-[9px] items-center relative shrink-0" data-node-id="131:41233">
            <div className="relative shrink-0 size-[77px]" data-node-id="131:41234">
              <div className="absolute left-0 rounded-[12px] size-[77px] top-0" data-node-id="131:41235">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242141} />
              </div>
              <div className="absolute left-[53px] size-[20px] top-[4px]" data-node-id="131:41236" data-name="icon_16px/select">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
              </div>
            </div>
            <div className="relative shrink-0 size-[77px]" data-node-id="131:41237">
              <div className="absolute left-0 rounded-[12px] size-[77px] top-0" data-node-id="131:41238">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242142} />
              </div>
              <div className="absolute left-[53px] size-[20px] top-[4px]" data-node-id="131:41239" data-name="icon_16px/select">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
              </div>
            </div>
            <div className="relative shrink-0 size-[77px]" data-node-id="131:41240">
              <div className="absolute left-0 rounded-[12px] size-[77px] top-0" data-node-id="131:41241">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242143} />
              </div>
              <div className="absolute left-[53px] size-[20px] top-[4px]" data-node-id="131:41242" data-name="icon_16px/select">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
              </div>
            </div>
            <div className="relative shrink-0 size-[77px]" data-node-id="131:41243">
              <div className="absolute left-0 rounded-[12px] size-[77px] top-0" data-node-id="131:41244">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242144} />
              </div>
              <div className="absolute left-[53px] size-[20px] top-[4px]" data-node-id="131:41245" data-name="icon_16px/select">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[9px] items-center relative shrink-0" data-node-id="131:41246">
            <div className="relative shrink-0 size-[77px]" data-node-id="131:41247">
              <div className="absolute left-0 rounded-[12px] size-[77px] top-0" data-node-id="131:41248">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242134} />
              </div>
              <div className="absolute left-[53px] size-[20px] top-[4px]" data-node-id="131:41249" data-name="icon_16px/select">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
              </div>
            </div>
            <div className="relative shrink-0 size-[77px]" data-node-id="131:41250">
              <div className="absolute left-0 rounded-[12px] size-[77px] top-0" data-node-id="131:41251">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242135} />
              </div>
              <div className="absolute left-[53px] size-[20px] top-[4px]" data-node-id="131:41252" data-name="icon_16px/select">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
              </div>
            </div>
            <div className="relative shrink-0 size-[77px]" data-node-id="131:41253">
              <div className="absolute left-0 rounded-[12px] size-[77px] top-0" data-node-id="131:41254">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242134} />
              </div>
              <div className="absolute left-[53px] size-[20px] top-[4px]" data-node-id="131:41255" data-name="icon_16px/select">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
              </div>
            </div>
            <div className="relative shrink-0 size-[77px]" data-node-id="131:41256">
              <div className="absolute left-0 rounded-[12px] size-[77px] top-0" data-node-id="131:41257">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242136} />
              </div>
              <div className="absolute left-[53px] size-[20px] top-[4px]" data-node-id="131:41258" data-name="icon_16px/select">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[9px] items-center relative shrink-0" data-node-id="131:41259">
            <div className="relative shrink-0 size-[77px]" data-node-id="131:41260">
              <div className="absolute left-0 rounded-[12px] size-[77px] top-0" data-node-id="131:41261">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242137} />
              </div>
              <div className="absolute left-[53px] size-[20px] top-[4px]" data-node-id="131:41262" data-name="icon_16px/select">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
              </div>
            </div>
            <div className="relative shrink-0 size-[77px]" data-node-id="131:41263">
              <div className="absolute left-0 rounded-[12px] size-[77px] top-0" data-node-id="131:41264">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242138} />
              </div>
              <div className="absolute left-[53px] size-[20px] top-[4px]" data-node-id="131:41265" data-name="icon_16px/select">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
              </div>
            </div>
            <div className="relative shrink-0 size-[77px]" data-node-id="131:41266">
              <div className="absolute left-0 rounded-[12px] size-[77px] top-0" data-node-id="131:41267">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242139} />
              </div>
              <div className="absolute left-[53px] size-[20px] top-[4px]" data-node-id="131:41268" data-name="icon_16px/select">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
              </div>
            </div>
            <div className="relative shrink-0 size-[77px]" data-node-id="131:41269">
              <div className="absolute left-0 rounded-[12px] size-[77px] top-0" data-node-id="131:41270">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242145} />
              </div>
              <div className="absolute left-[53px] size-[20px] top-[4px]" data-node-id="131:41271" data-name="icon_16px/select">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[9px] items-center relative shrink-0" data-node-id="131:41272">
            <div className="relative shrink-0 size-[77px]" data-node-id="131:41273">
              <div className="absolute left-0 rounded-[12px] size-[77px] top-0" data-node-id="131:41274">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242146} />
              </div>
              <div className="absolute left-[53px] size-[20px] top-[4px]" data-node-id="131:41275" data-name="icon_16px/select">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
              </div>
            </div>
            <div className="relative shrink-0 size-[77px]" data-node-id="131:41276">
              <div className="absolute bg-[#d9d9d9] left-0 rounded-[12px] size-[77px] top-0" data-node-id="131:41277" />
              <div className="absolute left-[53px] size-[20px] top-[4px]" data-node-id="131:41278" data-name="icon_16px/select">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
              </div>
            </div>
            <div className="relative shrink-0 size-[77px]" data-node-id="131:41279">
              <div className="absolute bg-[#d9d9d9] left-0 rounded-[12px] size-[77px] top-0" data-node-id="131:41280" />
              <div className="absolute left-[53px] size-[20px] top-[4px]" data-node-id="131:41281" data-name="icon_16px/select">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
              </div>
            </div>
            <div className="relative shrink-0 size-[77px]" data-node-id="131:41282">
              <div className="absolute bg-[#d9d9d9] left-0 rounded-[12px] size-[77px] top-0" data-node-id="131:41283" />
              <div className="absolute left-[53px] size-[20px] top-[4px]" data-node-id="131:41284" data-name="icon_16px/select">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute content-stretch flex items-center justify-between left-[20px] top-[20px] w-[335px]" data-node-id="131:41285">
          <Icon24Px className="relative shrink-0 size-[24px]" property1="关闭" />
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="131:41287">
            <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[16px] text-center whitespace-nowrap" data-node-id="131:41288">
              最近项目
            </p>
            <div className="flex items-center justify-center relative shrink-0" data-node-id="131:41289">
              <div className="-scale-y-100 flex-none">
                <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                  <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[5px] items-center justify-center left-[calc(50%+0.5px)] top-[calc(50%-0.5px)] w-[11px]" data-node-id="I131:41289;625:28034">
                    <div className="-scale-y-100 flex-none rotate-90">
                      <div className="h-[11px] relative w-[5px]">
                        <div className="absolute inset-[-3.67%_-8.88%_-3.67%_-4.97%]">
                          <img alt="" className="block max-w-none size-full" src={imgVector49} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <a className="block cursor-pointer relative shrink-0 size-[24px]" data-node-id="131:41290" data-name="icon_16px/select">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect1} />
          </a>
        </div>
      </div>
    </div>
  );
}
