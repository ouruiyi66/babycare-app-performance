const assetPathPrefix = "https://www.figma.com/api/mcp/asset/de73b4d1-393c-49e8-b886-62b6c29969d5";
const imgIcon24Px = `${assetPathPrefix}/9705da71ec965656.svg`;
const imgRectangle34627356 = `${assetPathPrefix}/f76b79ce1d1c2381.png`;
const imgRectangle34627357 = `${assetPathPrefix}/d3b36a66034059ca.png`;
const img = `${assetPathPrefix}/3b8be8d563d49037.svg`;
const imgVector4361 = `${assetPathPrefix}/1ffd235d1b86236b.svg`;
const imgFrame2116769677 = `${assetPathPrefix}/5e1e77899daca3ff.svg`;
const imgPolygon3 = `${assetPathPrefix}/4a5b92e77d943cb9.svg`;
const imgFrame2116769682 = `${assetPathPrefix}/06b19c83dae73e71.svg`;
const imgIcon20Pxicon = `${assetPathPrefix}/bb339ffdb71c0294.svg`;
const imgFrame2116769679 = `${assetPathPrefix}/7ebb112499e791d5.svg`;
const imgSubtract = `${assetPathPrefix}/66bbae86d7fe6ba3.svg`;
const imgSubtract1 = `${assetPathPrefix}/29c152152573ad7e.svg`;
const imgSubtract2 = `${assetPathPrefix}/af10065ab2fc56e0.svg`;
const imgSubtract3 = `${assetPathPrefix}/5b6920969d87fa44.svg`;
const imgFrame38 = `${assetPathPrefix}/5f18537cd9916b5d.svg`;
const imgBorderStroke = `${assetPathPrefix}/3fb0e36ba3151fe8.svg`;
const imgCap = `${assetPathPrefix}/d1cfe46cf168aa26.svg`;
const imgCapacity = `${assetPathPrefix}/daed77d5a9b44a49.svg`;
const imgWifi = `${assetPathPrefix}/39b4468f4cc277fb.svg`;
const imgCellularConnection = `${assetPathPrefix}/10793e5816457670.svg`;
const imgTime = `${assetPathPrefix}/170f37847a3ebda6.svg`;

type ComponentProps = {
  className?: string;
  property1?: "组合";
  propValue?: "light";
  satus?: "defalt";
};

function Component({ className, property1 = "组合", propValue = "light", satus = "defalt" }: ComponentProps) {
  return (
    <div className={className || "content-stretch flex flex-col items-start pt-[16px] relative w-[375px]"} data-node-id="1:95">
      <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-full" data-node-id="1:96">
        <div className="content-stretch flex gap-[11px] items-center px-[24px] relative shrink-0 w-full" data-node-id="1:97">
          <div className="backdrop-blur-[10px] content-stretch flex h-[48px] items-center justify-center relative rounded-[12px] shrink-0 w-[158px]" data-node-id="1:98" data-name="btn">
            <div className="bg-[#bebebe33] content-stretch flex flex-[1_0_0] h-[48px] items-center justify-center min-w-px overflow-clip p-[10px] relative rounded-[10000px]" data-node-id="I1:98;404:9693" data-name="按钮">
              <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[16px] text-center whitespace-nowrap" data-node-id="I1:98;404:9694">
                取消
              </p>
            </div>
          </div>
          <div className="backdrop-blur-[10px] content-stretch flex h-[48px] items-center justify-center relative rounded-[12px] shrink-0 w-[158px]" data-node-id="1:99" data-name="btn">
            <div className="bg-[#2f2f2f] content-stretch flex flex-[1_0_0] h-[48px] items-center justify-center min-w-px overflow-clip p-[10px] relative rounded-[10000px]" data-node-id="I1:99;404:9705" data-name="按钮">
              <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#fefbf4] text-[16px] text-center whitespace-nowrap" data-node-id="I1:99;404:9706">
                下一步
              </p>
            </div>
          </div>
        </div>
        <div className="h-[34px] relative shrink-0 w-full" data-node-id="1:100" data-name="iPhone X/Home Indicator/Home Indicator - On Light">
          <div className="-translate-x-1/2 absolute bg-black bottom-[9px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-node-id="I1:100;1:726" />
        </div>
      </div>
    </div>
  );
}

type Icon20PxProps = {
  className?: string;
  property1?: "列表视图";
};

function Icon20Px({ className, property1 = "列表视图" }: Icon20PxProps) {
  return (
    <div className={className || "relative size-[20px]"} data-node-id="60:23450">
      <div className="absolute contents left-[2.29px] top-[2.31px]" data-node-id="60:23451">
        <div className="absolute border-[#111] border-[1.5px] border-solid left-[2.29px] rounded-[2.436px] size-[6.428px] top-[11.31px]" data-node-id="60:23452" />
        <div className="absolute border-[#111] border-[1.5px] border-solid left-[11.29px] rounded-[2.436px] size-[6.428px] top-[2.31px]" data-node-id="60:23453" />
        <div className="absolute border-[#111] border-[1.5px] border-solid left-[11.29px] rounded-[2.436px] size-[6.428px] top-[11.31px]" data-node-id="60:23454" />
        <div className="absolute border-[#111] border-[1.5px] border-solid left-[2.29px] rounded-[2.436px] size-[6.428px] top-[2.31px]" data-node-id="60:23455" />
      </div>
    </div>
  );
}

function Icon24Px({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[24px]"} data-node-id="1:604" data-name="icon_24px/箭头">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Px} />
    </div>
  );
}

export default function Component1() {
  return (
    <div className="bg-[#f7f7f7] relative size-full" data-node-id="100:70531" data-name="切换日期">
      <div className="absolute bg-[#f7f7f7] h-[812px] left-0 overflow-clip top-0 w-[375px]" data-node-id="100:71403" data-name="1时光相册">
        <div className="absolute h-[280px] left-0 top-0 w-[375px]" data-node-id="100:71404" data-name="头部背景">
          <div className="absolute inset-[-5.03%_0_0_-9.41%]">
            <img alt="" className="block max-w-none size-full" src={img} />
          </div>
        </div>
        <div className="absolute h-[662px] left-[24px] top-[196px] w-0" data-node-id="100:71409">
          <div className="absolute inset-[0_-0.5px]">
            <img alt="" className="block max-w-none size-full" src={imgVector4361} />
          </div>
        </div>
        <div className="-translate-x-1/2 absolute h-[60px] left-1/2 top-[108px] w-[343px]" data-node-id="100:71416">
          <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['FZLanTingHei-DB-GBK:Regular'] items-start leading-[0] left-0 not-italic text-[#111] text-[20px] top-0 w-[80px]" data-node-id="100:71417">
            <div className="flex flex-col justify-center relative shrink-0 w-full" data-node-id="100:71418">
              <p className="leading-[1.5]">兜兜的</p>
            </div>
            <div className="flex flex-col justify-center relative shrink-0 w-full" data-node-id="100:71419">
              <p className="leading-[1.5]">时光相册</p>
            </div>
          </div>
          <div className="absolute content-stretch flex gap-[4px] items-center right-0 top-[27px]" data-node-id="100:71420">
            <div className="content-stretch flex gap-[4px] items-end justify-center relative shrink-0" data-node-id="100:71421">
              <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[26px] not-italic relative shrink-0 text-[#111] text-[26px] whitespace-nowrap" data-node-id="100:71422">
                2026
              </p>
              <div className="content-stretch flex h-[26px] items-end justify-center pb-[4px] relative shrink-0 w-[4px]" data-node-id="100:71423">
                <div className="h-[8.67px] relative shrink-0 w-[1.799px]" data-node-id="100:71424">
                  <div className="absolute inset-[-1.17%_-27.22%]">
                    <img alt="" className="block max-w-none size-full" src={imgFrame2116769677} />
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[26px] not-italic relative shrink-0 text-[#111] text-[26px] whitespace-nowrap" data-node-id="100:71426">
                07
              </p>
            </div>
            <div className="flex items-center justify-center relative shrink-0" data-node-id="100:71427">
              <div className="flex-none rotate-180">
                <div className="h-[9px] relative w-[14px]">
                  <div className="absolute bottom-1/4 left-[19.99%] right-[19.99%] top-[8.28%]">
                    <img alt="" className="block max-w-none size-full" src={imgPolygon3} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[16px] items-start left-1/2 top-[188px] w-[343px]" data-node-id="100:71429">
          <div className="content-stretch flex flex-col gap-[12px] items-end relative shrink-0 w-full" data-node-id="100:71430">
            <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-node-id="100:71431" data-name="文字">
              <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-node-id="100:71432">
                <div className="relative shrink-0 size-[16px]" data-node-id="100:71433">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2116769682} />
                </div>
                <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative" data-node-id="100:71438">
                  <div className="content-stretch flex items-end justify-center relative shrink-0" data-node-id="100:71439">
                    <p className="[word-break:break-word] font-['Babycare_type_TEXT:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="100:71440">
                      07/11 09:41
                    </p>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0 size-[24px]" data-node-id="100:71441">
                    <div className="flex-none rotate-90">
                      <div className="relative size-[24px]" data-name="icon_20px/设备图icon">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon20Pxicon} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex items-center pl-[32px] relative shrink-0 w-full" data-node-id="100:71442">
                <p className="[word-break:break-word] flex-[1_0_0] font-['PingFang_SC:Regular'] leading-[1.5] min-w-px not-italic opacity-50 relative text-[#111] text-[12px]" data-node-id="100:71443">
                  兜兜又长大啦
                </p>
              </div>
            </div>
            <div className="h-[174px] overflow-clip relative rounded-[16px] shrink-0 w-[311px]" data-node-id="100:71444">
              <div className="absolute h-[179px] left-[-5px] top-[-2px] w-[316px]" data-node-id="100:71445">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[205.71%] left-[-108.63%] max-w-none top-[-102.72%] w-[208.6%]" src={imgRectangle34627356} />
                </div>
              </div>
              <div className="absolute bottom-0 flex h-[53px] items-center justify-center left-[-5px] w-[321px]" data-node-id="100:71446">
                <div className="-scale-y-100 flex-none">
                  <div className="bg-gradient-to-b from-[#00000080] h-[53px] relative to-[#00000000] w-[321px]" />
                </div>
              </div>
              <div className="absolute bg-gradient-to-b from-[#00000080] h-[53px] left-[-5px] to-[#00000000] top-0 w-[321px]" data-node-id="100:71447" />
              <div className="absolute content-stretch flex gap-[4px] items-center left-[12px] top-[12px]" data-node-id="100:71448" data-name="时间">
                <div className="relative shrink-0 size-[10px]" data-node-id="100:71449">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2116769679} />
                </div>
                <p className="[word-break:break-word] font-['Babycare_type_TEXT:Medium'] leading-[8px] not-italic relative shrink-0 text-[8px] text-white whitespace-nowrap" data-node-id="100:71451">
                  2026/07/11 09:41:01
                </p>
              </div>
              <div className="absolute content-stretch flex items-center justify-end right-[12px] top-[12px]" data-node-id="100:71452" data-name="标签-弹窗标签">
                <div className="h-[17px] relative shrink-0 w-[5px]" data-node-id="I100:71452;3817:62825" data-name="Subtract">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract} />
                </div>
                <div className="bg-[#e5ded15c] content-stretch flex items-start p-[2px] relative shrink-0" data-node-id="I100:71452;3817:62826">
                  <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[normal] not-italic relative shrink-0 text-[#f9f3ec] text-[9px] whitespace-nowrap" data-node-id="I100:71452;3817:62827">
                    3个月19天
                  </p>
                </div>
                <div className="flex items-center justify-center relative shrink-0" data-node-id="I100:71452;3817:62828">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="h-[17px] relative w-[5px]" data-name="Subtract">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract1} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[12px] items-end relative shrink-0 w-full" data-node-id="100:71453">
            <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-node-id="100:71454" data-name="文字">
              <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-node-id="100:71455">
                <div className="relative shrink-0 size-[16px]" data-node-id="100:71456">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2116769682} />
                </div>
                <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative" data-node-id="100:71461">
                  <div className="content-stretch flex items-end justify-center relative shrink-0" data-node-id="100:71462">
                    <p className="[word-break:break-word] font-['Babycare_type_TEXT:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="100:71463">
                      07/02 12:41
                    </p>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0 size-[24px]" data-node-id="100:71464">
                    <div className="flex-none rotate-90">
                      <div className="relative size-[24px]" data-name="icon_20px/设备图icon">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon20Pxicon} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex items-center pl-[32px] relative shrink-0 w-full" data-node-id="100:71465">
                <p className="[word-break:break-word] flex-[1_0_0] font-['PingFang_SC:Regular'] leading-[1.5] min-w-px not-italic opacity-50 relative text-[#111] text-[12px]" data-node-id="100:71466">
                  陪你长大的路，风景独好陪你长大的路。
                </p>
              </div>
            </div>
            <div className="h-[174px] overflow-clip relative rounded-[16px] shrink-0 w-[311px]" data-node-id="100:71467">
              <div className="absolute h-[179px] left-[-5px] top-[-2px] w-[316px]" data-node-id="100:71468">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle34627357} />
              </div>
              <div className="-translate-x-1/2 absolute bg-gradient-to-b from-[#00000080] h-[53px] left-1/2 to-[#00000000] top-0 w-[321px]" data-node-id="100:71469" />
              <div className="absolute bottom-0 flex h-[53px] items-center justify-center left-[-5px] w-[321px]" data-node-id="100:71470">
                <div className="-scale-y-100 flex-none">
                  <div className="bg-gradient-to-b from-[#00000080] h-[53px] relative to-[#00000000] w-[321px]" />
                </div>
              </div>
              <div className="absolute content-stretch flex gap-[4px] items-center left-[12px] top-[12px]" data-node-id="100:71471" data-name="时间">
                <div className="relative shrink-0 size-[10px]" data-node-id="100:71472">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2116769679} />
                </div>
                <p className="[word-break:break-word] font-['Babycare_type_TEXT:Medium'] leading-[8px] not-italic relative shrink-0 text-[8px] text-white whitespace-nowrap" data-node-id="100:71474">
                  2026/07/02 12:41:01
                </p>
              </div>
              <div className="absolute content-stretch flex items-center justify-end right-[12px] top-[12px]" data-node-id="100:71475" data-name="标签-弹窗标签">
                <div className="h-[17px] relative shrink-0 w-[5px]" data-node-id="I100:71475;3817:62825" data-name="Subtract">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract2} />
                </div>
                <div className="bg-[#e5ded159] content-stretch flex items-start p-[2px] relative shrink-0" data-node-id="I100:71475;3817:62826">
                  <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[normal] not-italic relative shrink-0 text-[#f9f3ec] text-[9px] whitespace-nowrap" data-node-id="I100:71475;3817:62827">
                    2个月10天
                  </p>
                </div>
                <div className="flex items-center justify-center relative shrink-0" data-node-id="I100:71475;3817:62828">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="h-[17px] relative w-[5px]" data-name="Subtract">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract3} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute h-[8px] left-[145px] top-[158px] w-[33px]" data-node-id="100:71476">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame38} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[12px] items-end relative shrink-0 w-full" data-node-id="100:71480">
            <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-node-id="100:71481" data-name="文字">
              <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-node-id="100:71482">
                <div className="relative shrink-0 size-[16px]" data-node-id="100:71483">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2116769682} />
                </div>
                <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative" data-node-id="100:71488">
                  <div className="content-stretch flex items-end justify-center relative shrink-0" data-node-id="100:71489">
                    <p className="[word-break:break-word] font-['Babycare_type_TEXT:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="100:71490">
                      06/01 09:41
                    </p>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0 size-[24px]" data-node-id="100:71491">
                    <div className="flex-none rotate-90">
                      <div className="relative size-[24px]" data-name="icon_20px/设备图icon">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon20Pxicon} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex items-center pl-[32px] relative shrink-0 w-full" data-node-id="100:71492">
                <p className="[word-break:break-word] flex-[1_0_0] font-['PingFang_SC:Regular'] leading-[1.5] min-w-px not-italic opacity-50 relative text-[#111] text-[12px]" data-node-id="100:71493">
                  醒来后的小笑脸
                </p>
              </div>
            </div>
            <div className="h-[174px] overflow-clip relative rounded-[16px] shrink-0 w-[311px]" data-node-id="100:71494">
              <div className="absolute h-[179px] left-[-5px] top-[-2px] w-[316px]" data-node-id="100:71495">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle34627357} />
              </div>
              <div className="absolute bg-gradient-to-b from-[#00000080] h-[53px] left-[-5px] to-[#00000000] top-0 w-[321px]" data-node-id="100:71496" />
              <div className="absolute content-stretch flex gap-[4px] items-center left-[12px] top-[12px]" data-node-id="100:71497" data-name="时间">
                <div className="relative shrink-0 size-[10px]" data-node-id="100:71498">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2116769679} />
                </div>
                <p className="[word-break:break-word] font-['Babycare_type_TEXT:Medium'] leading-[8px] not-italic relative shrink-0 text-[8px] text-white whitespace-nowrap" data-node-id="100:71500">
                  2026/06/01 09:41:01
                </p>
              </div>
              <div className="absolute content-stretch flex items-center left-[245px] top-[12px]" data-node-id="100:71501" data-name="标签-弹窗标签">
                <div className="h-[17px] relative shrink-0 w-[5px]" data-node-id="I100:71501;3817:62825" data-name="Subtract">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract2} />
                </div>
                <div className="bg-[#e5ded159] content-stretch flex items-start p-[2px] relative shrink-0" data-node-id="I100:71501;3817:62826">
                  <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[normal] not-italic relative shrink-0 text-[#f9f3ec] text-[9px] whitespace-nowrap" data-node-id="I100:71501;3817:62827">
                    1个月10天
                  </p>
                </div>
                <div className="flex items-center justify-center relative shrink-0" data-node-id="I100:71501;3817:62828">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="h-[17px] relative w-[5px]" data-name="Subtract">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract3} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[12px] items-end relative shrink-0 w-full" data-node-id="100:71502">
            <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-node-id="100:71503" data-name="文字">
              <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-node-id="100:71504">
                <div className="relative shrink-0 size-[16px]" data-node-id="100:71505">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2116769682} />
                </div>
                <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative" data-node-id="100:71510">
                  <div className="content-stretch flex items-end justify-center relative shrink-0" data-node-id="100:71511">
                    <p className="[word-break:break-word] font-['Babycare_type_TEXT:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="100:71512">
                      05/12 10:30
                    </p>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0 size-[24px]" data-node-id="100:71513">
                    <div className="flex-none rotate-90">
                      <div className="relative size-[24px]" data-name="icon_20px/设备图icon">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon20Pxicon} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex items-center pl-[32px] relative shrink-0 w-full" data-node-id="100:71514">
                <p className="[word-break:break-word] flex-[1_0_0] font-['PingFang_SC:Regular'] leading-[1.5] min-w-px not-italic opacity-50 relative text-[#111] text-[12px]" data-node-id="100:71515">
                  醒来后的小笑脸
                </p>
              </div>
            </div>
            <div className="h-[174px] overflow-clip relative rounded-[16px] shrink-0 w-[311px]" data-node-id="100:71516">
              <div className="absolute h-[179px] left-[-5px] top-[-2px] w-[316px]" data-node-id="100:71517">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle34627357} />
              </div>
              <div className="absolute bg-gradient-to-b from-[#00000080] h-[53px] left-[-5px] to-[#00000000] top-0 w-[321px]" data-node-id="100:71518" />
              <div className="absolute content-stretch flex gap-[4px] items-center left-[12px] top-[12px]" data-node-id="100:71519" data-name="时间">
                <div className="relative shrink-0 size-[10px]" data-node-id="100:71520">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2116769679} />
                </div>
                <p className="[word-break:break-word] font-['Babycare_type_TEXT:Medium'] leading-[8px] not-italic relative shrink-0 text-[8px] text-white whitespace-nowrap" data-node-id="100:71522">
                  2026/05/12 10:30:01
                </p>
              </div>
              <div className="absolute content-stretch flex items-center justify-end right-[12px] top-[12px]" data-node-id="100:71523" data-name="标签-弹窗标签">
                <div className="h-[17px] relative shrink-0 w-[5px]" data-node-id="I100:71523;3817:62825" data-name="Subtract">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract2} />
                </div>
                <div className="bg-[#e5ded159] content-stretch flex items-start p-[2px] relative shrink-0" data-node-id="I100:71523;3817:62826">
                  <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[normal] not-italic relative shrink-0 text-[#f9f3ec] text-[9px] whitespace-nowrap" data-node-id="I100:71523;3817:62827">
                    20天
                  </p>
                </div>
                <div className="flex items-center justify-center relative shrink-0" data-node-id="I100:71523;3817:62828">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="h-[17px] relative w-[5px]" data-name="Subtract">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract3} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[12px] items-end relative shrink-0 w-full" data-node-id="100:71524">
            <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-node-id="100:71525" data-name="文字">
              <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-node-id="100:71526">
                <div className="relative shrink-0 size-[16px]" data-node-id="100:71527">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2116769682} />
                </div>
                <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative" data-node-id="100:71532">
                  <div className="content-stretch flex items-end justify-center relative shrink-0" data-node-id="100:71533">
                    <p className="[word-break:break-word] font-['Babycare_type_TEXT:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="100:71534">
                      04/23 09:41
                    </p>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0 size-[24px]" data-node-id="100:71535">
                    <div className="flex-none rotate-90">
                      <div className="relative size-[24px]" data-name="icon_20px/设备图icon">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon20Pxicon} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex items-center pl-[32px] relative shrink-0 w-full" data-node-id="100:71536">
                <p className="[word-break:break-word] flex-[1_0_0] font-['PingFang_SC:Regular'] leading-[1.5] min-w-px not-italic opacity-50 relative text-[#111] text-[12px]" data-node-id="100:71537">
                  醒来后的小笑脸
                </p>
              </div>
            </div>
            <div className="h-[174px] overflow-clip relative rounded-[16px] shrink-0 w-[311px]" data-node-id="100:71538">
              <div className="absolute h-[179px] left-[-5px] top-[-2px] w-[316px]" data-node-id="100:71539">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle34627357} />
              </div>
              <div className="absolute bg-gradient-to-b from-[#00000080] h-[53px] left-[-5px] to-[#00000000] top-0 w-[321px]" data-node-id="100:71540" />
              <div className="absolute content-stretch flex gap-[4px] items-center left-[12px] top-[12px]" data-node-id="100:71541" data-name="时间">
                <div className="relative shrink-0 size-[10px]" data-node-id="100:71542">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2116769679} />
                </div>
                <p className="[word-break:break-word] font-['Babycare_type_TEXT:Medium'] leading-[8px] not-italic relative shrink-0 text-[8px] text-white whitespace-nowrap" data-node-id="100:71544">
                  2026/04/23 09:41:01
                </p>
              </div>
              <div className="absolute content-stretch flex items-center justify-end right-[12px] top-[12px]" data-node-id="100:71545" data-name="标签-弹窗标签">
                <div className="h-[17px] relative shrink-0 w-[5px]" data-node-id="I100:71545;3817:62825" data-name="Subtract">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract2} />
                </div>
                <div className="bg-[#e5ded159] content-stretch flex items-start p-[2px] relative shrink-0" data-node-id="I100:71545;3817:62826">
                  <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[normal] not-italic relative shrink-0 text-[#f9f3ec] text-[9px] whitespace-nowrap" data-node-id="I100:71545;3817:62827">
                    1天
                  </p>
                </div>
                <div className="flex items-center justify-center relative shrink-0" data-node-id="I100:71545;3817:62828">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="h-[17px] relative w-[5px]" data-name="Subtract">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract3} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute content-stretch flex flex-col items-start left-0 top-0 w-[375px]" data-node-id="100:71546" data-name="顶部导航">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I100:71546;7900:200639">
            <div className="h-[44px] relative shrink-0 w-full" data-node-id="I100:71546;7900:200640" data-name="➤Status Bar">
              <div className="absolute contents right-[24px] top-[17px]" data-node-id="I100:71546;7900:200641" data-name="Battery">
                <div className="absolute h-[11px] right-[26px] top-[17px] w-[22px]" data-node-id="I100:71546;7900:200642" data-name="Border (Stroke)">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBorderStroke} />
                </div>
                <div className="absolute h-[4px] right-[24px] top-[21px] w-px" data-node-id="I100:71546;7900:200643" data-name="Cap">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCap} />
                </div>
                <div className="absolute h-[7px] right-[28px] top-[19px] w-[18px]" data-node-id="I100:71546;7900:200644" data-name="Capacity">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCapacity} />
                </div>
              </div>
              <div className="absolute h-[11px] right-[53px] top-[17px] w-[15px]" data-node-id="I100:71546;7900:200645" data-name="Wifi">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWifi} />
              </div>
              <div className="absolute h-[11px] right-[73px] top-[18px] w-[17px]" data-node-id="I100:71546;7900:200646" data-name="Cellular Connection">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCellularConnection} />
              </div>
              <div className="absolute inset-[32.18%_82.4%_24.14%_3.2%] overflow-clip" data-node-id="I100:71546;7900:200647" data-name="Time Style">
                <div className="-translate-y-1/2 absolute h-[11px] left-[12px] right-[14px] top-[calc(50%-1.11px)]" data-node-id="I100:71546;7900:200648" data-name="Time">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTime} />
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col h-[44px] items-start justify-center px-[16px] py-[3px] relative shrink-0 w-full" data-node-id="I100:71546;7900:200649" data-name="Component 1">
              <div className="content-stretch flex h-[39px] items-center relative shrink-0" data-node-id="I100:71546;7900:200650">
                <div className="content-stretch flex items-center relative shrink-0 w-[72px]" data-node-id="I100:71546;7900:200651">
                  <Icon24Px className="flex items-center justify-center relative shrink-0" />
                </div>
                <div className="h-[22px] relative shrink-0 w-[191px]" data-node-id="I100:71546;7900:200653" data-name="Top标题" />
                <div className="content-stretch flex gap-[20px] h-[24px] items-center justify-end relative shrink-0 w-[80px]" data-node-id="I100:71546;7900:200654">
                  <Icon20Px className="relative shrink-0 size-[20px]" />
                  <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[14px] text-center whitespace-nowrap" data-node-id="I100:71546;7900:200655">
                    管理
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 h-[34px] left-0 w-[375px]" data-node-id="100:71547" data-name="Home Indicator - On Light">
          <div className="-translate-x-1/2 absolute bg-[#111] bottom-[9px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-node-id="I100:71547;91:442" data-name="Rectangle" />
        </div>
      </div>
      <div className="-translate-y-1/2 absolute bg-[#00000080] h-[812px] left-0 top-1/2 w-[375px]" data-node-id="100:70683" />
      <div className="-translate-x-1/2 absolute bg-[#f7f7f7] bottom-[-10px] content-stretch flex flex-col gap-[6px] items-center left-[calc(50%+1px)] min-h-[244px] pt-[20px] rounded-tl-[40px] rounded-tr-[40px] w-[375px]" data-node-id="31:41606" data-name="抽屉/选择时间-精确到月">
        <div className="content-stretch flex flex-col gap-[14px] items-center relative shrink-0 w-full" data-node-id="I31:41606;3717:19046">
          <div className="content-stretch flex gap-[127px] items-center justify-center px-[20px] relative shrink-0 w-full" data-node-id="I31:41606;540:40067">
            <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.4] not-italic relative shrink-0 text-[#111] text-[18px] whitespace-nowrap" data-node-id="I31:41606;540:40069">
              选择月份
            </p>
          </div>
          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I31:41606;499:19827">
            <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[24px] shrink-0 w-[343px]" data-node-id="I31:41606;499:19860" data-name="Component 26">
              <div className="[word-break:break-word] bg-[#ffffff00] content-stretch flex font-['PingFang_SC:Medium'] gap-[57px] h-[42px] items-center justify-center leading-[0] not-italic relative rounded-[12px] shrink-0 text-[0px] text-[color:var(--次级文本,#888)] text-center w-[343px]" data-node-id="I31:41606;499:19860;499:19519">
                <p className="relative shrink-0 w-[52px]" data-node-id="I31:41606;499:19860;499:19520">
                  <span className="font-['PingFang_SC:Regular'] leading-[23px] text-[#b8b8b8] text-[15px]">2024</span>
                  <span className="font-['PingFang_SC:Regular'] leading-[23px] text-[#b8b8b8] text-[15px]">年</span>
                </p>
                <p className="relative shrink-0 w-[52px]" data-node-id="I31:41606;499:19860;499:19521">
                  <span className="font-['PingFang_SC:Regular'] leading-[23px] text-[#b8b8b8] text-[15px]">3</span>
                  <span className="font-['PingFang_SC:Regular'] leading-[23px] text-[#b8b8b8] text-[15px]">月</span>
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[24px] shrink-0 w-[343px]" data-node-id="I31:41606;499:19868" data-name="Component 27">
              <div className="[word-break:break-word] bg-[#ffffff00] content-stretch flex font-['PingFang_SC:Medium'] gap-[57px] h-[42px] items-center justify-center leading-[0] not-italic relative rounded-[12px] shrink-0 text-[0px] text-[color:var(--次级文本,#888)] text-center w-[343px]" data-node-id="I31:41606;499:19868;499:19519">
                <p className="relative shrink-0 w-[52px]" data-node-id="I31:41606;499:19868;499:19520">
                  <span className="font-['PingFang_SC:Regular'] leading-[23px] text-[#999] text-[15px]">2025</span>
                  <span className="font-['PingFang_SC:Regular'] leading-[23px] text-[#999] text-[15px]">年</span>
                </p>
                <p className="relative shrink-0 w-[52px]" data-node-id="I31:41606;499:19868;499:19521">
                  <span className="font-['PingFang_SC:Regular'] leading-[23px] text-[#999] text-[15px]">4</span>
                  <span className="font-['PingFang_SC:Regular'] leading-[23px] text-[#999] text-[15px]">月</span>
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[24px] shrink-0 w-[343px]" data-node-id="I31:41606;499:19816" data-name="选择条">
              <div className="[word-break:break-word] bg-white content-stretch flex font-['PingFang_SC:Medium'] gap-[57px] h-[42px] items-center justify-center not-italic relative rounded-[12px] shrink-0 text-[#111] text-center w-[343px]" data-node-id="I31:41606;499:19816;499:19519">
                <p className="leading-[0] relative shrink-0 text-[0px] w-[52px]" data-node-id="I31:41606;499:19816;499:19520">
                  <span className="leading-[23px] text-[15px]">2026</span>
                  <span className="leading-[23px] text-[15px]">年</span>
                </p>
                <p className="leading-[23px] relative shrink-0 text-[15px] w-[52px]" data-node-id="I31:41606;499:19816;499:19521">
                  5月
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[24px] shrink-0 w-[343px]" data-node-id="I31:41606;499:19834" data-name="Component 25">
              <div className="[word-break:break-word] bg-[#ffffff00] content-stretch flex font-['PingFang_SC:Medium'] gap-[57px] h-[42px] items-center justify-center leading-[0] not-italic relative rounded-[12px] shrink-0 text-[0px] text-[color:var(--次级文本,#888)] text-center w-[343px]" data-node-id="I31:41606;499:19834;499:19519">
                <p className="opacity-0 relative shrink-0 w-[52px]" data-node-id="I31:41606;499:19834;499:19520">
                  <span className="font-['Babycare_type_TEXT:Medium'] leading-[23px] text-[#999] text-[15px]">2027</span>
                  <span className="font-['FZLanTingHeiS-R-GB:Regular'] leading-[23px] text-[#999] text-[15px]">年</span>
                </p>
                <p className="relative shrink-0 w-[52px]" data-node-id="I31:41606;499:19834;499:19521">
                  <span className="font-['PingFang_SC:Regular'] leading-[23px] text-[#999] text-[15px]">6</span>
                  <span className="font-['PingFang_SC:Regular'] leading-[23px] text-[#999] text-[15px]">月</span>
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[24px] shrink-0 w-[343px]" data-node-id="I31:41606;499:19876" data-name="Component 28">
              <div className="[word-break:break-word] bg-[#ffffff00] content-stretch flex gap-[57px] h-[42px] items-center justify-center not-italic relative rounded-[12px] shrink-0 text-center w-[343px]" data-node-id="I31:41606;499:19876;499:19519">
                <p className="font-['PingFang_SC:Medium'] leading-[0] opacity-0 relative shrink-0 text-[0px] text-[color:var(--次级文本,#888)] w-[52px]" data-node-id="I31:41606;499:19876;499:19520">
                  <span className="font-['Babycare_type_TEXT:Medium'] leading-[23px] text-[#b8b8b8] text-[15px]">2028</span>
                  <span className="font-['FZLanTingHeiS-R-GB:Regular'] leading-[23px] text-[#b8b8b8] text-[15px]">年</span>
                </p>
                <p className="font-['PingFang_SC:Regular'] leading-[23px] relative shrink-0 text-[#b8b8b8] text-[15px] w-[52px]" data-node-id="I31:41606;499:19876;499:19521">
                  7月
                </p>
              </div>
            </div>
          </div>
        </div>
        <Component className="content-stretch flex flex-col items-start pt-[16px] relative shrink-0 w-[375px]" />
      </div>
    </div>
  );
}
