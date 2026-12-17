const assetPathPrefix = "https://www.figma.com/api/mcp/asset/22fb9814-dc95-48c1-91e9-4589dfbecabc";
const imgBorderStroke = `${assetPathPrefix}/5f32e.svg`;
const imgCap = `${assetPathPrefix}/7de07.svg`;
const imgCapacity = `${assetPathPrefix}/7ca4e.svg`;
const imgWifi = `${assetPathPrefix}/e5cf7.svg`;
const imgCellularConnection = `${assetPathPrefix}/ed7f6.svg`;
const imgTime = `${assetPathPrefix}/d4080.svg`;
const imgProperty1 = `${assetPathPrefix}/fc5ef.svg`;
const imgProperty1Ai = `${assetPathPrefix}/dacbb.svg`;
const imgProperty1Ai1 = `${assetPathPrefix}/619b7.svg`;
const imgAi = `${assetPathPrefix}/6200f.svg`;
const imgGroup2053140602 = `${assetPathPrefix}/af2f9.svg`;
const imgComponent2Variant4 = `${assetPathPrefix}/4b50c.svg`;
const imgGroup2053140022 = `${assetPathPrefix}/6af2d.svg`;
const imgProperty2 = `${assetPathPrefix}/57222.svg`;
const imgIcon16Px = `${assetPathPrefix}/b805e.svg`;
const imgProperty3 = `${assetPathPrefix}/e631c.svg`;
const imgGroup2053140483 = `${assetPathPrefix}/c1ff9.svg`;
const imgImage6346677 = `${assetPathPrefix}/437cf.png`;
const imgImage6346678 = `${assetPathPrefix}/a4e87.png`;
const imgRectangle346242122 = `${assetPathPrefix}/8cfba.png`;
const imgRectangle346242124 = `${assetPathPrefix}/66d0a.png`;
const imgRectangle346242125 = `${assetPathPrefix}/ca87e.png`;
const imgRectangle346242123 = `${assetPathPrefix}/8bc21.png`;
const imgRectangle346242126 = `${assetPathPrefix}/64a37.png`;
const imgRectangle346242127 = `${assetPathPrefix}/86b34.png`;
const imgRectangle346242128 = `${assetPathPrefix}/a4c6a.png`;
const imgRectangle346242129 = `${assetPathPrefix}/83d93.png`;
const imgRectangle346242130 = `${assetPathPrefix}/e9462.png`;
const imgRectangle346242131 = `${assetPathPrefix}/ac906.png`;
const imgRectangle346242132 = `${assetPathPrefix}/5a8ac.png`;
const imgIcon16Px1 = `${assetPathPrefix}/ba607.svg`;
const imgVector48 = `${assetPathPrefix}/e13f5.svg`;
const imgVector45 = `${assetPathPrefix}/498c5.svg`;
const imgIcon24Px = `${assetPathPrefix}/a5593.svg`;
const imgEllipse251434 = `${assetPathPrefix}/fbef4.svg`;
const imgEllipse251433 = `${assetPathPrefix}/63d16.svg`;
const imgIcon28 = `${assetPathPrefix}/c3a87.svg`;

type ComponentProps = {
  className?: string;
  propValue?: "light";
  propValue1?: "无icon";
  propValue2?: "无标题";
  propValue3?: "无icon";
};

function Component({ className, propValue = "light", propValue1 = "无icon", propValue2 = "无标题", propValue3 = "无icon" }: ComponentProps) {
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
      <Component className="-translate-x-1/2 absolute content-stretch flex flex-col items-start left-1/2 top-0 w-[375px]" />
    </div>
  );
}

function Icon16Px({ className }: { className?: string }) {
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

function Component1({ className }: { className?: string }) {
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

function Icon16Px1({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[16px]"} data-node-id="1:1717" data-name="icon_16px/四角星">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16Px} />
    </div>
  );
}

type Icon20PxProps = {
  className?: string;
  property1?: "赞" | "踩";
};

function Icon20Px({ className, property1 = "赞" }: Icon20PxProps) {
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

export default function Component13() {
  return (
    <div className="bg-[#f7f7f7] relative size-full" data-node-id="131:40638" data-name="13">
      <Ai className="-translate-x-1/2 absolute h-[812px] left-1/2 top-0 w-[375px]" />
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['PingFang_SC:Regular'] leading-[1.5] left-[187.5px] not-italic text-[#999] text-[12px] text-center top-[-387px] w-[343px]" data-node-id="131:40640">
        9:41
      </p>
      <div className="absolute bg-[rgba(255,255,255,0.9)] content-stretch flex items-start left-[167px] p-[16px] rounded-bl-[24px] rounded-br-[24px] rounded-tl-[24px] rounded-tr-[4px] top-[-349px]" data-node-id="131:40641">
        <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#506083] text-[16px] whitespace-nowrap" data-node-id="131:40642">
          睡觉出汗多是缺钙吗？
        </p>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[16px] top-[-327px] w-[343px]" data-node-id="131:40643">
        <div className="border border-solid border-white content-stretch flex flex-col gap-[20px] items-center p-[16px] relative rounded-bl-[24px] rounded-br-[24px] rounded-tl-[4px] rounded-tr-[24px] shadow-[0px_8px_15px_0px_rgba(0,0,0,0.02)] shrink-0 w-full" data-node-id="131:40644" style={{ backgroundImage: "linear-gradient(97.87246121286596deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.5) 100%)" }}>
          <div className="content-stretch flex flex-col gap-[28px] items-start relative shrink-0" data-node-id="131:40645">
            <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="131:40646">
              <div className="relative shrink-0 size-[16px]" data-node-id="131:40647" data-name="icon_16px/进度大">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16Px1} />
              </div>
              <div className="content-stretch flex items-center justify-center pb-px relative shrink-0" data-node-id="131:40648">
                <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="131:40649">
                  已完成思考
                </p>
              </div>
              <div className="relative shrink-0 size-[16px]" data-node-id="131:40650" data-name="icon_16px/arrow&复制icon">
                <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[5px] items-center justify-center left-[calc(50%+0.29px)] top-1/2 w-[11px]" data-node-id="I131:40650;625:27636">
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
            <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-node-id="131:40651">
              <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="131:40652">
                <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#999] text-[12px] whitespace-nowrap" data-node-id="131:40653">
                  <p className="leading-[1.5]">结合</p>
                </div>
                <div className="bg-white content-stretch flex gap-[8px] items-center pl-[4px] pr-[8px] py-[4px] relative rounded-[18px] shrink-0" data-node-id="131:40654">
                  <div className="border border-solid border-white relative rounded-[122.5px] shrink-0 size-[18px]" data-node-id="131:40655" data-name="image 6346677">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[122.5px]">
                      <div className="absolute inset-0 overflow-hidden rounded-[122.5px]">
                        <img alt="" className="absolute h-[107.66%] left-[-6.54%] max-w-none top-[-4.84%] w-[113.9%]" src={imgImage6346677} />
                      </div>
                      <div className="absolute inset-0 overflow-hidden rounded-[122.5px]">
                        <img alt="" className="absolute left-[-20.64%] max-w-none size-[140.55%] top-[-7.85%]" src={imgImage6346678} />
                      </div>
                    </div>
                  </div>
                  <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="131:40656">
                    <p className="leading-[1.5]">小壳宝宝宝</p>
                  </div>
                  <Icon16Px className="relative shrink-0 size-[16px]" />
                </div>
                <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#999] text-[12px] whitespace-nowrap" data-node-id="131:40658">
                  <p className="leading-[1.5]">个性化数据思考</p>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col font-['PingFang_SC:Regular'] gap-[12px] items-start not-italic relative shrink-0 text-[16px]" data-node-id="131:40659">
                <p className="leading-[1.5] relative shrink-0 text-[#111] text-justify w-[311px]" data-node-id="131:40660">
                  1 岁宝宝睡觉出汗多，大多不是缺钙，最常见是捂热和生理特点导致。
                </p>
                <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-node-id="131:40661">
                  <p className="leading-[1.5] relative shrink-0 text-[#111] whitespace-nowrap" data-node-id="131:40662">
                    正常生理性出汗（占绝大多数）
                  </p>
                  <div className="leading-[0] relative shrink-0 text-[#666] text-justify w-[311px]" data-node-id="131:40663">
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
          <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="131:40664">
            <div className="h-0 relative shrink-0 w-[311.003px]" data-node-id="131:40665">
              <div className="absolute inset-[-0.25px_0]">
                <img alt="" className="block max-w-none size-full" src={imgVector45} />
              </div>
            </div>
            <div className="content-stretch flex gap-[20px] items-center justify-end relative shrink-0 w-full" data-node-id="131:40666">
              <Icon20Px className="relative shrink-0 size-[20px]" />
              <Icon20Px className="overflow-clip relative shrink-0 size-[20px]" property1="踩" />
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[272px]" data-node-id="131:40669">
          <div className="bg-white border border-solid border-white content-stretch flex flex-col items-start pl-[12px] pr-[8px] py-[8px] relative rounded-[100px] shrink-0" data-node-id="131:40670" data-name="AI 关联追问">
            <div className="backdrop-blur-[10px] content-stretch flex gap-[12px] items-center relative shrink-0" data-node-id="I131:40670;4450:172762" data-name="AI_list">
              <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="I131:40670;4450:172763" data-name="content">
                <Icon16Px1 className="relative shrink-0 size-[16px]" />
                <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] max-w-[261px] not-italic relative shrink-0 text-[#666] text-[14px] whitespace-nowrap" data-node-id="I131:40670;4450:172765">
                  怎么判断宝宝睡觉冷热？
                </p>
              </div>
              <div className="relative shrink-0 size-[20px]" data-node-id="I131:40670;4450:172766" data-name="icon_24px/箭头">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Px} />
              </div>
            </div>
          </div>
          <div className="bg-white border border-solid border-white content-stretch flex flex-col items-start pl-[12px] pr-[8px] py-[8px] relative rounded-[100px] shrink-0" data-node-id="131:40671" data-name="AI 关联追问">
            <div className="backdrop-blur-[10px] content-stretch flex gap-[12px] items-center relative shrink-0" data-node-id="I131:40671;4450:172762" data-name="AI_list">
              <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="I131:40671;4450:172763" data-name="content">
                <Icon16Px1 className="relative shrink-0 size-[16px]" />
                <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] max-w-[261px] not-italic relative shrink-0 text-[#666] text-[14px] whitespace-nowrap" data-node-id="I131:40671;4450:172765">
                  1岁宝宝睡觉时穿多少、盖多少合适？
                </p>
              </div>
              <div className="relative shrink-0 size-[20px]" data-node-id="I131:40671;4450:172766" data-name="icon_24px/箭头">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Px} />
              </div>
            </div>
          </div>
          <div className="bg-white border border-solid border-white content-stretch flex flex-col items-start pl-[12px] pr-[8px] py-[8px] relative rounded-[100px] shrink-0" data-node-id="131:40672" data-name="AI 关联追问">
            <div className="backdrop-blur-[10px] content-stretch flex gap-[12px] items-center relative shrink-0" data-node-id="I131:40672;4450:172762" data-name="AI_list">
              <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="I131:40672;4450:172763" data-name="content">
                <Icon16Px1 className="relative shrink-0 size-[16px]" />
                <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] max-w-[261px] not-italic relative shrink-0 text-[#666] text-[14px] whitespace-nowrap" data-node-id="I131:40672;4450:172765">
                  宝宝出汗多需要就医吗？
                </p>
              </div>
              <div className="relative shrink-0 size-[20px]" data-node-id="I131:40672;4450:172766" data-name="icon_24px/箭头">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Px} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute h-[472px] left-0 overflow-clip top-[340px] w-[375px]" data-node-id="131:40673">
        <div className="absolute h-[152px] left-[-17px] top-[92px] w-[405px]" data-node-id="131:40675">
          <div className="absolute inset-[-65.79%_-24.69%]">
            <img alt="" className="block max-w-none size-full" src={imgEllipse251434} />
          </div>
        </div>
        <div className="absolute h-[58px] left-[-17px] top-[84px] w-[405px]" data-node-id="131:40676">
          <div className="absolute inset-[-120.69%_-17.28%]">
            <img alt="" className="block max-w-none size-full" src={imgEllipse251433} />
          </div>
        </div>
        <div className="absolute contents left-[20px] top-[74px]" data-node-id="131:40677">
          <div className="absolute contents left-[295px] top-[74px]" data-node-id="131:40678">
            <div className="-translate-x-1/2 absolute flex items-center justify-center left-[calc(50%+137.5px)] size-[60px] top-[74px]" data-node-id="131:40680">
              <div className="-scale-y-100 flex-none rotate-180">
                <div className="bg-white relative rounded-[48px] shadow-[0px_20px_30px_0px_rgba(0,0,0,0.03)] size-[60px]" data-name="底色" />
              </div>
            </div>
            <div className="-translate-x-1/2 absolute flex items-center justify-center left-[calc(50%+137.5px)] size-[60px] top-[74px]" data-node-id="131:40681">
              <div className="-scale-y-100 flex-none rotate-180">
                <div className="border-[#a6ccfe] border-[1.6px] border-solid relative rounded-[32px] size-[60px]" data-name="描边" />
              </div>
            </div>
            <Icon28 className="absolute left-[311px] size-[28px] top-[90px]" />
          </div>
          <div className="-translate-x-1/2 absolute bg-white h-[60px] left-[calc(50%-38px)] rounded-[48px] shadow-[0px_20px_30px_0px_rgba(0,0,0,0.03)] top-[74px] w-[259px]" data-node-id="131:40683" data-name="底色" />
          <div className="-translate-x-1/2 absolute border-[#a6ccfe] border-[1.6px] border-solid h-[60px] left-[calc(50%-38px)] rounded-[32px] top-[74px] w-[259px]" data-node-id="131:40684" data-name="描边" />
          <div className="absolute content-stretch flex gap-[12px] items-center left-[32px] top-[86px]" data-node-id="131:40685">
            <div className="flex items-center justify-center relative shrink-0" data-node-id="131:40686">
              <div className="-scale-y-100 flex-none rotate-180">
                <div className="overflow-clip relative rounded-[49.5px] size-[36px]" data-name="icon_36px添加">
                  <div className="absolute flex items-center justify-center left-0 size-[36px] top-0" data-node-id="131:40687">
                    <div className="-scale-y-100 flex-none rotate-180">
                      <div className="bg-black relative rounded-[18px] size-[36px]" />
                    </div>
                  </div>
                  <div className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-1/2 size-[28px] top-1/2" data-node-id="131:40688">
                    <div className="-scale-y-100 flex-none rotate-180">
                      <div className="relative size-[28px]" data-name="icon_28">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon28} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#999] text-[16px] whitespace-nowrap" data-node-id="131:40689">
              <p className="leading-[1.5]">想聊什么都可以和我说～</p>
            </div>
          </div>
        </div>
        <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[20px] top-[150px]" data-node-id="131:40690">
          <div className="content-stretch flex gap-[13px] items-start relative shrink-0" data-node-id="131:40691">
            <div className="h-[77px] relative rounded-[24px] shrink-0 w-[161px]" data-node-id="131:40692">
              <div className="absolute bg-[rgba(255,255,255,0.9)] h-[77px] left-0 rounded-[24px] shadow-[0px_5px_12px_0px_rgba(0,0,0,0.03)] top-0 w-[161px]" data-node-id="131:40693" />
              <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4px] items-center left-[56px] top-1/2 w-[50px]" data-node-id="131:40694">
                <Component1 className="relative shrink-0 size-[24px]" />
                <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#111] text-[14px] text-center w-[min-content]" data-node-id="131:40700">
                  拍照
                </p>
              </div>
            </div>
            <a className="block cursor-pointer h-[77px] relative rounded-[24px] shrink-0 w-[161px]" data-node-id="131:40701">
              <div className="absolute bg-[rgba(255,255,255,0.9)] h-[77px] left-0 rounded-[24px] shadow-[0px_5px_12px_0px_rgba(0,0,0,0.03)] top-0 w-[161px]" data-node-id="131:40702" />
              <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4px] items-center left-[56px] top-1/2 w-[50px]" data-node-id="131:40703">
                <Icon32Px className="overflow-clip relative shrink-0 size-[32px]" />
                <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#111] text-[14px] text-center w-[min-content]" data-node-id="131:40709">
                  相册
                </p>
              </div>
            </a>
          </div>
          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="131:40710">
            <div className="content-stretch flex flex-col gap-[9px] items-start relative shrink-0" data-node-id="131:40711">
              <div className="content-stretch flex gap-[9px] items-center relative shrink-0" data-node-id="131:40712">
                <div className="relative rounded-[12px] shrink-0 size-[77px]" data-node-id="131:40713">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242122} />
                </div>
                <div className="relative rounded-[12px] shrink-0 size-[77px]" data-node-id="131:40714">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242124} />
                </div>
                <div className="relative rounded-[12px] shrink-0 size-[77px]" data-node-id="131:40715">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242122} />
                </div>
                <div className="relative rounded-[12px] shrink-0 size-[77px]" data-node-id="131:40716">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242125} />
                </div>
              </div>
              <div className="content-stretch flex gap-[9px] items-center relative shrink-0" data-node-id="131:40717">
                <div className="relative rounded-[12px] shrink-0 size-[77px]" data-node-id="131:40718">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242123} />
                </div>
                <div className="relative rounded-[12px] shrink-0 size-[77px]" data-node-id="131:40719">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242126} />
                </div>
                <div className="relative rounded-[12px] shrink-0 size-[77px]" data-node-id="131:40720">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242127} />
                </div>
                <div className="relative rounded-[12px] shrink-0 size-[77px]" data-node-id="131:40721">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242128} />
                </div>
              </div>
              <div className="content-stretch flex gap-[9px] items-center relative shrink-0" data-node-id="131:40722">
                <div className="relative rounded-[12px] shrink-0 size-[77px]" data-node-id="131:40723">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242129} />
                </div>
                <div className="relative rounded-[12px] shrink-0 size-[77px]" data-node-id="131:40724">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242130} />
                </div>
                <div className="relative rounded-[12px] shrink-0 size-[77px]" data-node-id="131:40725">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242131} />
                </div>
                <div className="relative rounded-[12px] shrink-0 size-[77px]" data-node-id="131:40726">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle346242132} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bg-[rgba(255,255,255,0.6)] content-stretch flex gap-[12px] items-center left-[20px] px-[12px] py-[10px] rounded-[26px] top-[24px]" data-node-id="131:40727">
          <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="131:40728">
            <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#999] text-[12px] whitespace-nowrap" data-node-id="131:40729">
              <p className="leading-[1.5]">为</p>
            </div>
            <div className="content-stretch flex gap-[8px] items-center relative rounded-[18px] shrink-0" data-node-id="131:40730">
              <div className="border border-solid border-white relative rounded-[122.5px] shrink-0 size-[18px]" data-node-id="131:40731" data-name="image 6346677">
                <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[122.5px]">
                  <img alt="" className="absolute h-[107.66%] left-[-6.54%] max-w-none top-[-4.84%] w-[113.9%]" src={imgImage6346677} />
                </div>
              </div>
              <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="131:40732">
                <p className="leading-[1.5]">小壳宝宝宝</p>
              </div>
            </div>
            <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#999] text-[12px] whitespace-nowrap" data-node-id="131:40733">
              <p className="leading-[1.5]">咨询</p>
            </div>
          </div>
          <Icon16Px className="relative shrink-0 size-[16px]" />
        </div>
      </div>
      <Ai1 className="-translate-x-1/2 absolute h-[119px] left-1/2 overflow-clip top-0 w-[375px]" />
    </div>
  );
}
