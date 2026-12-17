const assetPathPrefix = "https://www.figma.com/api/mcp/asset/12ba4ccc-6033-40ee-8eab-3f4108451a2d";
const imgIcon24Px = `${assetPathPrefix}/9705da71ec965656.svg`;
const imgIcon16Px = `${assetPathPrefix}/65c1b1e24a1ae094.svg`;
const imgProperty1 = `${assetPathPrefix}/09971754040f31c6.svg`;
const imgProperty2 = `${assetPathPrefix}/77787b0147c388f7.svg`;
const imgImage6346676 = `${assetPathPrefix}/1dffa7a1aac13815.png`;
const imgImage6346677 = `${assetPathPrefix}/c16b9dab8f3161a6.png`;
const imgImage6346738 = `${assetPathPrefix}/c745611dcf3897af.png`;
const imgImage6346739 = `${assetPathPrefix}/057dd0b102ca9035.png`;
const imgImage291 = `${assetPathPrefix}/2e2418a5c913054a.png`;
const imgImage292 = `${assetPathPrefix}/4b3abb0df8188054.png`;
const img1 = `${assetPathPrefix}/b176b4b98c200004.png`;
const imgImage6346920 = `${assetPathPrefix}/3bed84a528ed1644.png`;
const imgImage6346921 = `${assetPathPrefix}/3aa517368707bf15.png`;
const imgAi1 = `${assetPathPrefix}/de4e94b7a8ce6c68.png`;
const img = `${assetPathPrefix}/de9e1eb5129ab03f.svg`;
const img12 = `${assetPathPrefix}/3cd028df469bb52f.svg`;
const imgGroup2053139596 = `${assetPathPrefix}/cdc1ad39e4ce1774.svg`;
const imgRectangle346241515 = `${assetPathPrefix}/4ea3c4d2cee46b03.svg`;
const imgEllipse7 = `${assetPathPrefix}/d2acd4ed4f214cc8.svg`;
const imgSubtract = `${assetPathPrefix}/af165bdde3f48a86.svg`;
const imgSubtract1 = `${assetPathPrefix}/310753f8dc2ac053.svg`;
const imgImage6346737 = `${assetPathPrefix}/640e9195dc64f54b.svg`;
const imgGroup2053140012 = `${assetPathPrefix}/984055fe5d9a7acd.svg`;
const imgEllipse251436 = `${assetPathPrefix}/7b69afab7f501037.svg`;
const imgVector1700 = `${assetPathPrefix}/f595c9db94efa1d6.svg`;
const imgIcon24Px1 = `${assetPathPrefix}/b241b8fd9ca4e82a.svg`;
const imgFrame2116768754 = `${assetPathPrefix}/f309850ffeefc64c.svg`;
const imgComponent49 = `${assetPathPrefix}/357c948a2f4e6001.svg`;
const imgComponent50 = `${assetPathPrefix}/f946d185cc672c8d.svg`;
const imgFrame2116769074 = `${assetPathPrefix}/b1f3cbe80bb20a5a.svg`;
const imgVector48 = `${assetPathPrefix}/59bbba1e96cc9b98.svg`;
const imgEllipse251279 = `${assetPathPrefix}/0d1ae6c50701c374.svg`;
const imgEllipse251280 = `${assetPathPrefix}/8c297d5efdb414a4.svg`;
const imgEllipse251281 = `${assetPathPrefix}/81affea0fadf3ec4.svg`;
const imgRectangle346242138 = `${assetPathPrefix}/5fe8731481449e27.svg`;
const imgRectangle346242139 = `${assetPathPrefix}/79c96a8f2882341d.svg`;
const imgUnion = `${assetPathPrefix}/b31c3b0da384d14b.svg`;
const imgVector49 = `${assetPathPrefix}/6faec609942d3a94.svg`;
const imgVector50 = `${assetPathPrefix}/9e32c502a666ba72.svg`;
const img2 = `${assetPathPrefix}/d75e8b4c7a7dd5be.svg`;
const imgPolygon6 = `${assetPathPrefix}/dbdd4ffeb9a579f5.svg`;
const imgSubtract2 = `${assetPathPrefix}/204d1a179699c621.svg`;
const imgSubtract3 = `${assetPathPrefix}/a99aaff0fdda16ff.svg`;
const imgRectangle346241894 = `${assetPathPrefix}/007822135bf53131.svg`;
const imgVector4390 = `${assetPathPrefix}/765f1757a2afe6cc.svg`;
const imgRectangle346241893 = `${assetPathPrefix}/d8a4c9579f5f5c6c.svg`;
const imgEllipse251405 = `${assetPathPrefix}/24252630053cba55.svg`;
const imgEllipse251397 = `${assetPathPrefix}/d3a1f0d4c1d92880.svg`;
const imgImage6346919 = `${assetPathPrefix}/7a36438715d33938.svg`;
const imgGroup2053140532 = `${assetPathPrefix}/8dd1bb7485f57f87.svg`;
const imgRectangle346242063 = `${assetPathPrefix}/534a35996ba33d33.svg`;
const imgRectangle346241895 = `${assetPathPrefix}/40d366d0e5671d26.svg`;
const imgVector51 = `${assetPathPrefix}/57b6bef91bd67d11.svg`;
const imgBorderStroke = `${assetPathPrefix}/3fb0e36ba3151fe8.svg`;
const imgCap = `${assetPathPrefix}/d1cfe46cf168aa26.svg`;
const imgCapacity = `${assetPathPrefix}/daed77d5a9b44a49.svg`;
const imgWifi = `${assetPathPrefix}/39b4468f4cc277fb.svg`;
const imgCellularConnection = `${assetPathPrefix}/10793e5816457670.svg`;
const imgTime = `${assetPathPrefix}/170f37847a3ebda6.svg`;
const imgIcon24Px2 = `${assetPathPrefix}/2ac4c01533f51607.svg`;

function Icon24Px({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[24px]"} data-node-id="1:604" data-name="icon_24px/箭头">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Px} />
    </div>
  );
}

function Icon16Px({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[16px]"} data-node-id="1:3059" data-name="icon_16px/四角星">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16Px} />
    </div>
  );
}

type Component49Props = {
  className?: string;
  property1?: "方" | "三角" | "圆";
};

function Component49({ className, property1 = "圆" }: Component49Props) {
  const is = property1 === "圆";
  return (
    <div className={className || "relative size-[12px]"} id={is ? "node-95_36640" : property1 === "三角" ? "node-95_36638" : "node-95_36636"}>
      {["三角", "圆"].includes(property1) && <img alt="" className="absolute block inset-0 max-w-none size-full" src={is ? imgProperty2 : imgProperty1} />}
      {property1 === "方" && <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[#e10042] border-[1.5px] border-solid border-white left-1/2 rounded-[2px] size-[7.5px] top-1/2" data-node-id="95:36637" />}
    </div>
  );
}

export default function Component() {
  return (
    <div className="bg-[#f7f7f7] relative size-full" data-node-id="95:36643" data-name="睡眠报告">
      <div className="absolute h-[280px] left-0 top-0 w-[375px]" data-node-id="95:36644" data-name="头部背景">
        <div className="absolute inset-[-3.74%_0_0_-3.07%]">
          <img alt="" className="block max-w-none size-full" src={img} />
        </div>
      </div>
      <div className="absolute contents left-[211.41px] top-[-10.49px]" data-node-id="95:36649">
        <div className="absolute flex h-[169.18px] items-center justify-center left-[211.41px] top-[-10.49px] w-[169.19px]" data-node-id="95:36650">
          <div className="flex-none rotate-[-0.28deg]">
            <div className="h-[168.357px] relative w-[168.362px]" data-name="编组 12">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={img12} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute h-[15.575px] left-[311.09px] top-[217.47px] w-[10.262px]" data-node-id="95:36652">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup2053139596} />
      </div>
      <div className="absolute h-[195px] left-[16px] top-[176px] w-[343px]" data-node-id="95:36654">
        <div className="-translate-x-1/2 absolute h-[194px] left-1/2 top-0 w-[343px]" data-node-id="95:36655">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle346241515} />
        </div>
        <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[20px] top-[20px] w-[303px]" data-node-id="95:36656">
          <div className="content-stretch flex gap-[11px] items-center relative shrink-0" data-node-id="95:36657" data-name="宝宝信息">
            <div className="overflow-clip relative rounded-[58px] shrink-0 size-[40px]" data-node-id="95:36658">
              <div className="absolute left-0 size-[40px] top-0" data-node-id="95:36659">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse7} />
              </div>
              <div className="absolute left-[-0.67px] rounded-[122.5px] size-[41.338px] top-[-0.5px]" data-node-id="95:36660" data-name="image 6346676">
                <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[122.5px]">
                  <div className="absolute inset-0 overflow-hidden rounded-[122.5px]">
                    <img alt="" className="absolute h-[107.66%] left-[-6.54%] max-w-none top-[-4.84%] w-[113.9%]" src={imgImage6346676} />
                  </div>
                  <div className="absolute inset-0 overflow-hidden rounded-[122.5px]">
                    <img alt="" className="absolute left-[-20.64%] max-w-none size-[140.55%] top-[-7.85%]" src={imgImage6346677} />
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="95:36661">
              <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[16px] whitespace-nowrap" data-node-id="95:36662">
                兜兜宝宝
              </p>
              <div className="content-stretch flex items-center relative shrink-0" data-node-id="95:36663" data-name="标签-常规标签">
                <div className="h-[19px] relative shrink-0 w-[5px]" data-node-id="I95:36663;930:19585" data-name="Subtract">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract} />
                </div>
                <div className="bg-[#e5ded199] content-stretch flex h-[19px] items-start p-[2px] relative shrink-0" data-node-id="I95:36663;930:19586">
                  <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[normal] not-italic relative shrink-0 text-[#7b685a] text-[10px] whitespace-nowrap" data-node-id="I95:36663;930:19589">
                    3个月
                  </p>
                </div>
                <div className="flex items-center justify-center relative shrink-0" data-node-id="I95:36663;930:19590">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="h-[19px] relative w-[5px]" data-name="Subtract">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract1} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[1.5] not-italic relative shrink-0 w-full" data-node-id="95:36664">
            <p className="font-['PingFang_SC:Medium'] min-w-full relative shrink-0 text-[#111] text-[16px] w-[min-content]" data-node-id="95:36665">
              太棒了，宝宝睡眠状态很好！
            </p>
            <p className="font-['PingFang_SC:Regular'] relative shrink-0 text-[#999] text-[12px] w-[303px]" data-node-id="95:36666">
              宝宝近几天的入睡时间比较稳定，今天继续保持熟悉的睡前节奏就好
            </p>
          </div>
        </div>
        <div className="absolute h-[96px] left-[197px] overflow-clip top-[-16.5px] w-[146px]" data-node-id="95:36667">
          <div className="absolute contents left-[28px] top-[60.63px]" data-node-id="95:36668">
            <div className="absolute h-[44.284px] left-[12.12px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[15.88px_5.192px] mask-size-[109.558px_39.092px] mix-blend-multiply top-[55.44px] w-[123.395px]" data-node-id="95:36670" style={{ maskImage: `url("${imgImage6346737}")` }} data-name="image 6346737">
              <div aria-hidden className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 overflow-hidden">
                  <img alt="" className="absolute h-[276.07%] left-0 max-w-none top-[-160.9%] w-full" src={imgImage6346738} />
                </div>
                <img alt="" className="absolute max-w-none object-cover opacity-20 size-full" src={imgImage6346739} />
              </div>
            </div>
          </div>
          <div className="absolute h-[116.678px] left-[8.15px] top-[-13.68px] w-[129.408px]" data-node-id="95:36671" data-name="image (29) 1">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage291} />
          </div>
          <div className="absolute h-[116.678px] left-[8.15px] mix-blend-screen opacity-14 top-[-13.68px] w-[129.408px]" data-node-id="95:36672" data-name="image (29) 2">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage292} />
          </div>
          <div className="absolute h-[116.678px] left-[8.15px] opacity-9 top-[-13.68px] w-[129.408px]" data-node-id="95:36673" data-name="image (29) 3">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage292} />
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[16px] top-[331px] w-[343px]" data-node-id="95:36674">
        <div className="bg-white content-stretch flex flex-col items-start overflow-clip p-[16px] relative rounded-[24px] shrink-0 w-[343px]" data-node-id="95:36675">
          <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="95:36676">
            <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="95:36677">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="95:36678">
                <div className="content-stretch flex flex-col gap-[12px] items-start justify-center relative shrink-0 w-full" data-node-id="95:36679">
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="95:36680">
                    <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap" data-node-id="95:36681">
                      昨日总睡眠
                    </p>
                    <div className="content-stretch flex items-center justify-center relative shrink-0" data-node-id="95:36682">
                      <p className="[text-underline-position:from-font] [word-break:break-word] decoration-from-font decoration-solid font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#999] text-[10px] underline whitespace-nowrap" data-node-id="95:36683">
                        同月龄宝宝睡眠参考
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="95:36684">
                    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="95:36685">
                      <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[42px] not-italic relative shrink-0 text-[#111] text-[28px] whitespace-nowrap" data-node-id="95:36686">
                        12
                      </p>
                      <div className="content-stretch flex flex-col h-[42px] items-start pb-[11px] pt-[17px] relative shrink-0" data-node-id="95:36687">
                        <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic opacity-30 relative shrink-0 text-[#111] text-[12px] w-full" data-node-id="95:36688">
                          时
                        </p>
                      </div>
                      <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[42px] not-italic relative shrink-0 text-[#111] text-[28px] whitespace-nowrap" data-node-id="95:36689">
                        40
                      </p>
                      <div className="content-stretch flex flex-col h-[42px] items-start pb-[11px] pt-[17px] relative shrink-0" data-node-id="95:36690">
                        <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[0] not-italic opacity-30 relative shrink-0 text-[#111] text-[12px] w-full" data-node-id="95:36691">
                          <span className="leading-[1.5]">分，</span>
                          <span className="leading-[1.5]">比近7天平均多25分钟</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="95:36692">
                <div className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-node-id="95:36693">
                  <div className="bg-[#fafafa] content-stretch flex gap-[8px] items-center p-[12px] relative rounded-[11.284px] shrink-0 w-[150px]" data-node-id="95:36694">
                    <div className="flex items-center justify-center relative shrink-0" data-node-id="95:36695">
                      <div className="-scale-y-100 flex-none rotate-180">
                        <div className="overflow-clip relative size-[24px]" data-name="icon_24px/ai智能看护">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[24px] top-1/2" data-node-id="95:36708" data-name="睡眠">
                            <div className="-translate-x-1/2 -translate-y-1/2 absolute contents left-[calc(50%-0.02px)] top-1/2" data-node-id="95:36709">
                              <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[20.673px] items-center justify-center left-[calc(50%-0.02px)] top-1/2 w-[21.67px]" data-node-id="95:36710">
                                <div className="-scale-y-100 flex-none rotate-180">
                                  <div className="h-[20.673px] relative w-[21.67px]">
                                    <div className="absolute inset-[-3.12%_-3.12%_-3.36%_-3.32%]">
                                      <img alt="" className="block max-w-none size-full" src={imgGroup2053140012} />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0" data-node-id="95:36716">
                      <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[10px] whitespace-nowrap" data-node-id="95:36717">
                        夜醒·2次
                      </p>
                      <div className="h-[16px] overflow-clip relative shrink-0 w-[95px]" data-node-id="95:36718">
                        <div className="absolute content-stretch flex gap-px items-center left-0 top-[-5.5px]" data-node-id="95:36719">
                          <div className="content-stretch flex flex-col items-center justify-center pt-[4px] relative shrink-0" data-node-id="95:36720">
                            <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[10px] whitespace-nowrap" data-node-id="95:36721">
                              共睡
                            </p>
                          </div>
                          <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[18px] whitespace-nowrap" data-node-id="95:36722">
                            9
                          </p>
                          <div className="content-stretch flex h-[20px] items-center justify-center pt-[4px] relative shrink-0" data-node-id="95:36723">
                            <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[10px] whitespace-nowrap" data-node-id="95:36724">
                              小时
                            </p>
                          </div>
                          <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[18px] whitespace-nowrap" data-node-id="95:36725">
                            20
                          </p>
                          <div className="content-stretch flex flex-col items-center justify-center pt-[4px] relative shrink-0 w-[10px]" data-node-id="95:36726">
                            <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[10px] w-full" data-node-id="95:36727">
                              分
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[#fafafa] content-stretch flex gap-[8px] items-center p-[12px] relative rounded-[11.284px] shrink-0 w-[150px]" data-node-id="95:36728">
                    <div className="flex items-center justify-center relative shrink-0" data-node-id="95:36729">
                      <div className="-scale-y-100 flex-none rotate-180">
                        <div className="overflow-clip relative size-[24px]" data-name="icon_24px/ai智能看护">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-1/2 size-[13px] top-1/2" data-node-id="95:36742">
                            <div className="-scale-y-100 flex-none rotate-180">
                              <div className="relative size-[13px]">
                                <div className="absolute inset-[-5.77%]">
                                  <img alt="" className="block max-w-none size-full" src={imgEllipse251436} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0" data-node-id="95:36745">
                      <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[10px] w-[56px]" data-node-id="95:36746">
                        白天·3觉
                      </p>
                      <div className="h-[16px] overflow-clip relative shrink-0 w-[87px]" data-node-id="95:36747">
                        <div className="absolute content-stretch flex gap-px items-center left-0 top-[-5.5px]" data-node-id="95:36748">
                          <div className="content-stretch flex flex-col items-center justify-center pt-[4px] relative shrink-0" data-node-id="95:36749">
                            <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[10px] whitespace-nowrap" data-node-id="95:36750">
                              共睡
                            </p>
                          </div>
                          <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[18px] whitespace-nowrap" data-node-id="95:36751">
                            3
                          </p>
                          <div className="content-stretch flex h-[20px] items-center justify-center pt-[4px] relative shrink-0" data-node-id="95:36752">
                            <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[10px] whitespace-nowrap" data-node-id="95:36753">
                              小时
                            </p>
                          </div>
                          <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[18px] whitespace-nowrap" data-node-id="95:36754">
                            20
                          </p>
                          <div className="content-stretch flex flex-col items-center justify-center pt-[4px] relative shrink-0 w-[10px]" data-node-id="95:36755">
                            <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[10px] w-full" data-node-id="95:36756">
                              分
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-[#fafafa] content-stretch flex gap-[8px] items-center p-[12px] relative rounded-[16px] shrink-0 w-[311px]" data-node-id="95:36757">
                  <div className="[word-break:break-word] content-stretch flex gap-[4px] h-[37px] items-center leading-[1.5] not-italic px-[12px] py-[8px] relative rounded-[12px] shrink-0 text-white w-[79.738px] whitespace-nowrap" data-node-id="95:36758" style={{ backgroundImage: "linear-gradient(90deg, rgb(144, 172, 214) 0%, rgb(144, 172, 214) 100%), url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 79.738 37' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(5.7268 0.060933 -0.043427 4.0816 39.869 20.244)'><stop stop-color='rgba(217,229,244,1)' offset='0'/><stop stop-color='rgba(255,255,255,0.54)' offset='1'/></radialGradient></defs></svg>\")" }}>
                    <p className="font-['Babycare_type_TEXT:Semibold'] relative shrink-0 text-[14px]" data-node-id="95:36759">
                      21:18
                    </p>
                    <p className="font-['PingFang_SC:Regular'] opacity-80 relative shrink-0 text-[10px] text-center" data-node-id="95:36760">
                      入睡
                    </p>
                  </div>
                  <div className="flex-[1_0_0] h-0 min-w-px relative" data-node-id="95:36761">
                    <div className="absolute inset-[-3.46px_-0.42%_-3.46px_0]">
                      <img alt="" className="block max-w-none size-full" src={imgVector1700} />
                    </div>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex gap-[4px] h-[37px] items-center justify-center leading-[1.5] not-italic px-[12px] py-[8px] relative rounded-[12px] shrink-0 text-white w-[79.738px] whitespace-nowrap" data-node-id="95:36762" style={{ backgroundImage: "linear-gradient(90deg, rgb(242, 200, 103) 0%, rgb(242, 200, 103) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.2) 100%), url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 79.738 37' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='0.20000000298023224'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(3.2446 -4.7871 10.317 1.5056 12.334 22.174)'><stop stop-color='rgba(242,200,103,1)' offset='0'/><stop stop-color='rgba(245,214,141,1)' offset='0.25'/><stop stop-color='rgba(249,228,179,1)' offset='0.5'/><stop stop-color='rgba(255,255,255,1)' offset='1'/></radialGradient></defs></svg>\"), linear-gradient(180deg, rgba(255, 255, 255, 0.12) 0%, rgba(242, 200, 103, 0.12) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}>
                    <p className="font-['Babycare_type_TEXT:Semibold'] relative shrink-0 text-[14px]" data-node-id="95:36763">
                      06:48
                    </p>
                    <p className="font-['PingFang_SC:Regular'] opacity-80 relative shrink-0 text-[10px] text-center" data-node-id="95:36764">
                      醒来
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white content-stretch flex flex-col items-center p-[16px] relative rounded-[24px] shrink-0 w-[343px]" data-node-id="95:36765">
          <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0 w-full" data-node-id="95:36766">
            <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="95:36767">
              <div className="grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0 w-full" data-node-id="95:36768">
                <div className="col-1 content-stretch flex items-center justify-between ml-0 mt-0 relative row-1 w-full" data-node-id="95:36769">
                  <div className="content-stretch flex items-center relative shrink-0 w-[160px]" data-node-id="95:36770">
                    <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap" data-node-id="95:36771">
                      睡眠过程
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="95:36772">
                    <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#999] text-[12px] whitespace-nowrap" data-node-id="95:36773">
                      查看回放
                    </p>
                    <div className="relative shrink-0 size-[24px]" data-node-id="95:36774" data-name="icon_24px/箭头">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Px1} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-[311px]" data-node-id="95:36775">
                <div className="content-stretch flex gap-[20px] items-center justify-end relative shrink-0 w-full" data-node-id="95:36776">
                  <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="95:36777">
                    <Component49 className="relative shrink-0 size-[12px]" />
                    <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#999] text-[12px] whitespace-nowrap" data-node-id="95:36779">
                      趴睡
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="95:36780">
                    <Component49 className="relative shrink-0 size-[12px]" property1="三角" />
                    <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#999] text-[12px] whitespace-nowrap" data-node-id="95:36782">
                      面部遮挡
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="95:36783">
                    <Component49 className="relative shrink-0 size-[12px]" property1="方" />
                    <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#999] text-[12px] whitespace-nowrap" data-node-id="95:36785">
                      离床
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[12px] items-end relative shrink-0 w-full" data-node-id="95:36786">
                  <div className="h-[106px] relative shrink-0 w-[311px]" data-node-id="95:36787">
                    <div className="absolute h-[82px] left-[56px] top-[12px] w-[259px]" data-node-id="95:36788">
                      <div className="absolute inset-[-14.63%_0_-14.63%_-0.19%]">
                        <img alt="" className="block max-w-none size-full" src={imgFrame2116768754} />
                      </div>
                    </div>
                    <div className="absolute content-stretch flex flex-col gap-[8px] items-start leading-[0] left-0 top-0 w-[299px]" data-node-id="95:36802">
                      <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-node-id="95:36803">
                        <div className="bg-[#dee6f3] col-1 h-[30px] ml-[95px] mt-0 relative rounded-[4px] row-1 w-[34px]" data-node-id="95:36804" />
                        <div className="bg-[#fbefd1] col-1 h-[30px] ml-[239px] mt-0 relative rounded-[4px] row-1 w-[10px]" data-node-id="95:36805" />
                        <div className="bg-[#fbefd1] col-1 h-[30px] ml-[275px] mt-0 relative rounded-[4px] row-1 w-[14px]" data-node-id="95:36806" />
                        <p className="[word-break:break-word] col-1 font-['PingFang_SC:Medium'] leading-[1.5] ml-0 mt-0 not-italic relative row-1 text-[#111] text-[12px] whitespace-nowrap" data-node-id="95:36807">
                          哭闹
                        </p>
                      </div>
                      <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-node-id="95:36808">
                        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[56px] mt-0 place-items-start relative row-1" data-node-id="95:36809">
                          <div className="bg-[#fce5ec] col-1 h-[30px] ml-0 mt-0 relative rounded-[4px] row-1 w-[39px]" data-node-id="95:36810" />
                          <div className="col-1 ml-[16px] mt-[11px] relative row-1 size-[8px]" data-node-id="95:36811" data-name="Component 49">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent49} />
                          </div>
                        </div>
                        <p className="[word-break:break-word] col-1 font-['PingFang_SC:Medium'] leading-[1.5] ml-0 mt-[6px] not-italic relative row-1 text-[#111] text-[12px] whitespace-nowrap" data-node-id="95:36812">
                          睡觉中
                        </p>
                        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[129px] mt-0 place-items-start relative row-1" data-node-id="95:36813">
                          <div className="bg-[#fce5ec] col-1 h-[30px] ml-0 mt-0 relative rounded-[4px] row-1 w-[21px]" data-node-id="95:36814" />
                          <div className="bg-[#dee6f3] col-1 h-[30px] ml-[21px] mt-0 relative rounded-[4px] row-1 w-[27px]" data-node-id="95:36815" />
                          <div className="col-1 ml-[7px] mt-[11px] relative row-1 size-[8px]" data-node-id="95:36816" data-name="Component 49">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponent50} />
                          </div>
                        </div>
                        <div className="bg-[#fbefd1] col-1 h-[30px] ml-[229px] mt-0 relative rounded-[4px] row-1 w-[10px]" data-node-id="95:36817" />
                        <div className="bg-[#fbefd1] col-1 h-[30px] ml-[249px] mt-0 relative rounded-[4px] row-1 w-[26px]" data-node-id="95:36818" />
                        <div className="bg-[#fbefd1] col-1 h-[30px] ml-[289px] mt-0 relative rounded-[4px] row-1 w-[10px]" data-node-id="95:36819" />
                      </div>
                      <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-node-id="95:36820">
                        <p className="[word-break:break-word] col-1 font-['PingFang_SC:Medium'] leading-[1.5] ml-0 mt-[6px] not-italic relative row-1 text-[#111] text-[12px] whitespace-nowrap" data-node-id="95:36821">
                          宝宝活动
                        </p>
                        <div className="bg-[#fce5ec] col-1 h-[30px] ml-[174px] mt-0 relative rounded-[4px] row-1 w-[22px]" data-node-id="95:36822" />
                        <div className="bg-[#fbefd1] col-1 h-[30px] ml-[196px] mt-0 relative rounded-[4px] row-1 w-[33px]" data-node-id="95:36823" />
                        <div className="col-1 ml-[181px] mt-[11px] relative row-1 size-[8px]" data-node-id="95:36824" data-name="Component 49">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[#e10042] border border-solid border-white left-1/2 rounded-[1.333px] size-[5px] top-1/2" data-node-id="I95:36824;7763:73977" />
                        </div>
                        <div className="bg-[#fdf7e8] col-1 h-[22px] ml-[253px] mt-[0.61px] opacity-15 relative rounded-[2px] row-1 w-[14px]" data-node-id="95:36825" />
                      </div>
                    </div>
                  </div>
                  <div className="h-[43px] relative shrink-0 w-[267px]" data-node-id="95:36826">
                    <div className="absolute contents left-0 top-[19px]" data-node-id="95:36827">
                      <div className="absolute contents left-0 top-[19px]" data-node-id="95:36828">
                        <div className="absolute bg-[#f2c867] h-[2px] left-[149px] rounded-[20px] top-[19px] w-[118px]" data-node-id="95:36829" />
                        <div className="absolute bg-[#90acd6] h-[2px] left-0 rounded-[20px] top-[19px] w-[149px]" data-node-id="95:36830" />
                      </div>
                    </div>
                    <div className="[word-break:break-word] absolute content-stretch flex font-['Babycare_type_TEXT:Semibold'] gap-[7.2px] items-center leading-[1.5] left-[4px] not-italic text-[#999] text-[10px] text-right top-0" data-node-id="95:36831">
                      <p className="relative shrink-0 w-[13px]" data-node-id="95:36832">
                        20
                      </p>
                      <p className="relative shrink-0 w-[13px]" data-node-id="95:36833">
                        21
                      </p>
                      <p className="relative shrink-0 w-[13px]" data-node-id="95:36834">
                        22
                      </p>
                      <p className="relative shrink-0 w-[13px]" data-node-id="95:36835">
                        23
                      </p>
                      <p className="relative shrink-0 w-[13px]" data-node-id="95:36836">
                        00
                      </p>
                      <p className="relative shrink-0 w-[13px]" data-node-id="95:36837">
                        01
                      </p>
                      <p className="relative shrink-0 w-[13px]" data-node-id="95:36838">
                        02
                      </p>
                      <p className="relative shrink-0 w-[13px]" data-node-id="95:36839">
                        03
                      </p>
                      <p className="relative shrink-0 w-[13px]" data-node-id="95:36840">
                        04
                      </p>
                      <p className="relative shrink-0 w-[13px]" data-node-id="95:36841">
                        05
                      </p>
                      <p className="relative shrink-0 w-[13px]" data-node-id="95:36842">
                        06
                      </p>
                      <p className="relative shrink-0 w-[13px]" data-node-id="95:36843">
                        07
                      </p>
                      <p className="relative shrink-0 w-[13px]" data-node-id="95:36844">
                        08
                      </p>
                    </div>
                    <div className="absolute content-stretch flex gap-[16px] items-center left-[127px] top-[25px]" data-node-id="95:36845">
                      <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="95:36846">
                        <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic opacity-60 relative shrink-0 text-[#111] text-[12px] whitespace-nowrap" data-node-id="95:36847">
                          夜间时段
                        </p>
                        <div className="bg-[#90acd6] h-[2px] relative rounded-[20px] shrink-0 w-[10px]" data-node-id="95:36848" />
                      </div>
                      <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="95:36849">
                        <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic opacity-60 relative shrink-0 text-[#111] text-[12px] whitespace-nowrap" data-node-id="95:36850">
                          白天时段
                        </p>
                        <div className="bg-[#f2c867] h-[2px] relative rounded-[20px] shrink-0 w-[10px]" data-node-id="95:36851" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="h-[68px] overflow-clip relative shrink-0 w-[311px]" data-node-id="95:36852">
              <div className="absolute bg-gradient-to-r from-[#fafafa] h-[68px] left-0 rounded-[16px] to-[#f7f7f7] top-0 w-[311px]" data-node-id="95:36853" />
              <div className="absolute bottom-0 h-[41px] right-0 w-[59px]" data-node-id="95:36854">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2116769074} />
              </div>
              <div className="absolute h-[50px] left-[8px] top-[9px] w-[42px]" data-node-id="95:36856">
                <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[48.502px] left-[calc(50%+0.47px)] top-[calc(50%+0.25px)] w-[40.947px]" data-node-id="95:36857" data-name="本体 1">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img1} />
                </div>
              </div>
              <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-start left-[62px] top-1/2" data-node-id="95:36858">
                <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[12px] whitespace-nowrap" data-node-id="95:36859">
                  划重点
                </p>
                <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-node-id="95:36860">
                  <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] max-w-[199px] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="95:36861">
                    昨天记录到2次需要关注的睡眠事件
                  </p>
                  <div className="content-stretch flex items-center relative shrink-0" data-node-id="95:36862">
                    <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#999] text-[12px] whitespace-nowrap" data-node-id="95:36863">
                      查看
                    </p>
                    <div className="relative shrink-0 size-[14px]" data-node-id="95:36864" data-name="右">
                      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[9.625px] items-center justify-center left-1/2 top-1/2 w-[4.813px]" data-node-id="I95:36864;475:19904">
                        <div className="-scale-y-100 flex-none rotate-180">
                          <div className="h-[9.625px] relative w-[4.813px]">
                            <div className="absolute inset-[-3.86%_-7.71%_-3.86%_-3.38%]">
                              <img alt="" className="block max-w-none size-full" src={imgVector48} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white content-stretch flex flex-col gap-[12px] items-start pl-[16px] pr-[15px] py-[16px] relative rounded-[24px] shrink-0 w-[343px]" data-node-id="95:36865">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-[311px]" data-node-id="95:36866">
            <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-node-id="95:36867">
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="95:36868">
                <p className="[word-break:break-word] col-1 font-['PingFang_SC:Medium'] leading-[1.5] ml-0 mt-0 not-italic relative row-1 text-[16px] text-black whitespace-nowrap" data-node-id="95:36869">
                  昨天睡姿
                </p>
                <div className="col-1 content-stretch flex gap-[4px] h-[6.667px] items-center ml-[237px] mt-[5px] relative row-1 w-[4px]" data-node-id="95:36870" />
              </div>
              <div className="content-stretch flex flex-col gap-[28px] items-center justify-center pb-[24px] relative shrink-0 w-[311px]" data-node-id="95:36873">
                <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-node-id="95:36874">
                  <div className="content-stretch flex gap-[20px] items-start relative shrink-0" data-node-id="95:36875">
                    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="95:36876">
                      <div className="relative shrink-0 size-[8px]" data-node-id="95:36877">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse251279} />
                      </div>
                      <div className="[word-break:break-word] content-stretch flex gap-[4px] items-center leading-[1.5] not-italic relative shrink-0 text-[12px] whitespace-nowrap" data-node-id="95:36878">
                        <p className="font-['PingFang_SC:Regular'] relative shrink-0 text-[#999]" data-node-id="95:36879">
                          仰卧
                        </p>
                        <p className="font-['Babycare_type_TEXT:Semibold'] relative shrink-0 text-[#111]" data-node-id="95:36880">
                          25.0%
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="95:36881">
                      <div className="relative shrink-0 size-[8px]" data-node-id="95:36882">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse251280} />
                      </div>
                      <div className="[word-break:break-word] content-stretch flex gap-[4px] items-center not-italic relative shrink-0 text-[12px] whitespace-nowrap" data-node-id="95:36883">
                        <p className="font-['PingFang_SC:Regular'] leading-[1.5] relative shrink-0 text-[#999]" data-node-id="95:36884">
                          左侧卧
                        </p>
                        <p className="font-['Babycare_type_TEXT:Semibold'] leading-[0] relative shrink-0 text-[#111]" data-node-id="95:36885">
                          <span className="leading-[1.5]">50</span>
                          <span className="leading-[1.5]">.0</span>
                          <span className="leading-[1.5]">%</span>
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="95:36886">
                      <div className="relative shrink-0 size-[8px]" data-node-id="95:36887">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse251281} />
                      </div>
                      <div className="[word-break:break-word] content-stretch flex gap-[4px] items-center not-italic relative shrink-0 text-[12px] whitespace-nowrap" data-node-id="95:36888">
                        <p className="font-['PingFang_SC:Regular'] leading-[1.5] relative shrink-0 text-[#999]" data-node-id="95:36889">
                          右侧卧
                        </p>
                        <p className="font-['Babycare_type_TEXT:Semibold'] leading-[0] relative shrink-0 text-[#111]" data-node-id="95:36890">
                          <span className="leading-[1.5]">25.0</span>
                          <span className="leading-[1.5]">%</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="h-[102px] relative shrink-0 w-full" data-node-id="95:36891">
                  <p className="[word-break:break-word] absolute font-['Babycare_type_TEXT:Semibold'] inset-[24.51%_17.36%_60.78%_68.49%] leading-[1.5] not-italic text-[#999] text-[10px] whitespace-nowrap" data-node-id="95:36924">
                    6h20min
                  </p>
                  <p className="[word-break:break-word] absolute font-['Babycare_type_TEXT:Semibold'] inset-[94.12%_57.56%_-8.82%_28.94%] leading-[1.5] not-italic text-[#999] text-[10px] text-right whitespace-nowrap" data-node-id="95:36925">
                    3h10min
                  </p>
                  <p className="[word-break:break-word] absolute font-['Babycare_type_TEXT:Semibold'] inset-[3.92%_63.99%_81.37%_22.51%] leading-[1.5] not-italic text-[#999] text-[10px] text-right whitespace-nowrap" data-node-id="95:36926">
                    3h10min
                  </p>
                  <div className="absolute contents left-[116px] top-[11px]" data-node-id="95:36927" data-name="Mask group">
                    <div className="absolute left-[96px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[10px_10px] mask-size-[100px_100px] size-[60px] top-[-9px]" data-node-id="95:36929" style={{ maskImage: `url("${imgRectangle346242138}")` }}>
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle346242139} />
                    </div>
                    <div className="absolute bg-[#96d4e6] border-2 border-solid border-white left-[96px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[10px_-50px] mask-size-[100px_100px] size-[60px] top-[51px]" data-node-id="95:36930" style={{ maskImage: `url("${imgRectangle346242138}")` }} />
                    <div className="absolute h-[120px] left-[156px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-50px_10px] mask-size-[100px_100px] top-[-9px] w-[60px]" data-node-id="95:36931" style={{ maskImage: `url("${imgRectangle346242138}")` }} data-name="Union">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUnion} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="h-[68px] overflow-clip relative shrink-0 w-[311px]" data-node-id="95:36934">
            <div className="absolute bg-gradient-to-r from-[#fafafa] h-[68px] left-0 rounded-[16px] to-[#f7f7f7] top-0 w-[311px]" data-node-id="95:36935" />
            <div className="absolute h-[50px] left-[8px] top-[9px] w-[42px]" data-node-id="95:36936">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[48.502px] left-[calc(50%+0.47px)] top-[calc(50%+0.25px)] w-[40.947px]" data-node-id="95:36937" data-name="本体 1">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img1} />
              </div>
            </div>
            <div className="absolute bottom-0 h-[41px] right-0 w-[59px]" data-node-id="95:36938">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2116769074} />
            </div>
            <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-start left-[62px] top-1/2" data-node-id="95:36940">
              <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[12px] whitespace-nowrap" data-node-id="95:36941">
                近7天观察
              </p>
              <div className="content-stretch flex items-start relative shrink-0" data-node-id="95:36942">
                <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] max-w-[199px] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="95:36943">
                  宝宝近期左右侧卧整体较均衡
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white content-stretch flex flex-col items-start p-[16px] relative rounded-[24px] shrink-0 w-[343px]" data-node-id="95:36944" data-name="Component 50">
          <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0 w-[311px]" data-node-id="95:36945">
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-[311px]" data-node-id="95:36946">
              <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap" data-node-id="95:36947">
                近期睡眠节奏
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="95:36948">
              <div className="bg-[#fafafa] content-stretch flex items-center justify-between p-[12px] relative rounded-[36px] shrink-0 w-full" data-node-id="95:36949">
                <div className="content-stretch flex items-center p-[4px] relative rounded-[36px] shrink-0" data-node-id="95:36950">
                  <div className="relative shrink-0 size-[16px]" data-node-id="95:36951" data-name="右">
                    <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I95:36951;573:65993">
                      <div className="-scale-y-100 flex-none">
                        <div className="h-[11px] relative w-[5px]">
                          <div className="absolute inset-[-3.67%_-8.88%_-3.67%_-4.97%]">
                            <img alt="" className="block max-w-none size-full" src={imgVector49} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex gap-[2px] h-[21px] items-center justify-center relative shrink-0 w-[77px]" data-node-id="95:36952">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[14px] text-center whitespace-nowrap" data-node-id="95:36953">
                    07.28-08.03
                  </p>
                </div>
                <div className="flex items-center justify-center relative shrink-0" data-node-id="95:36956">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="content-stretch flex items-center p-[4px] relative rounded-[36px]">
                      <div className="relative shrink-0 size-[16px]" data-node-id="95:36957" data-name="右">
                        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I95:36957;573:65993">
                          <div className="-scale-y-100 flex-none">
                            <div className="h-[11px] relative w-[5px]">
                              <div className="absolute inset-[-3.67%_-8.88%_-3.67%_-4.97%]">
                                <img alt="" className="block max-w-none size-full" src={imgVector50} />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="h-[181px] relative shrink-0 w-full" data-node-id="95:36958">
                <div className="absolute bottom-0 h-[168px] left-[15px] w-[280px]" data-node-id="95:36959">
                  <div className="-translate-x-1/2 [word-break:break-word] absolute content-stretch flex font-['Babycare_type_TEXT:Semibold'] gap-[20px] items-center leading-[1.5] left-[calc(50%+0.5px)] not-italic text-[12px] text-center top-[150.09px]" data-node-id="95:36960" data-name="日期">
                    <p className="relative shrink-0 text-[#999] whitespace-nowrap" data-node-id="95:36961">
                      7.28
                    </p>
                    <p className="relative shrink-0 text-[#999] whitespace-nowrap" data-node-id="95:36962">
                      7.29
                    </p>
                    <p className="relative shrink-0 text-[#999] whitespace-nowrap" data-node-id="95:36963">
                      7.30
                    </p>
                    <p className="relative shrink-0 text-[#999] w-[23px]" data-node-id="95:36964">
                      7.31
                    </p>
                    <p className="relative shrink-0 text-[#999] w-[23px]" data-node-id="95:36965">
                      8.1
                    </p>
                    <p className="relative shrink-0 text-[#999] w-[23px]" data-node-id="95:36966">
                      8.2
                    </p>
                    <p className="relative shrink-0 text-[#90acd6] w-[23px]" data-node-id="95:36967">
                      8.3
                    </p>
                  </div>
                  <div className="absolute h-[142.094px] left-px top-0 w-[280px]" data-node-id="95:36968" data-name="表格">
                    <div className="absolute inset-[0_0_-0.7%_0]">
                      <img alt="" className="block max-w-none size-full" src={img2} />
                    </div>
                  </div>
                </div>
                <div className="absolute h-[24px] left-[252px] top-[0.04px] w-[57px]" data-node-id="95:36988" data-name="标签">
                  <div className="absolute flex h-[5px] items-center justify-center left-[25px] top-[19px] w-[8px]" data-node-id="95:36989">
                    <div className="-scale-y-100 flex-none">
                      <div className="h-[5px] relative w-[8px]">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPolygon6} />
                      </div>
                    </div>
                  </div>
                  <div className="absolute content-stretch flex items-start left-0 top-0" data-node-id="95:36990" data-name="标签-身份标签">
                    <div className="content-stretch flex items-center justify-center relative shrink-0" data-node-id="I95:36990;6339:99156" data-name="标签-身份标签">
                      <div className="h-[19px] relative shrink-0 w-[5px]" data-node-id="I95:36990;6339:99156;1115:43483" data-name="Subtract">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract2} />
                      </div>
                      <div className="bg-[#90acd6] content-stretch flex h-[19px] items-start pb-px pt-[2px] px-[2px] relative shrink-0" data-node-id="I95:36990;6339:99156;1115:43484">
                        <p className="[word-break:break-word] font-['PingFang_SC:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[10px] text-white whitespace-nowrap" data-node-id="I95:36990;6339:99156;1115:43485">
                          12时40分
                        </p>
                      </div>
                      <div className="flex items-center justify-center relative shrink-0" data-node-id="I95:36990;6339:99156;1115:43486">
                        <div className="-scale-y-100 flex-none rotate-180">
                          <div className="h-[19px] relative w-[5px]" data-name="Subtract">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract3} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="h-[148px] overflow-clip relative rounded-[24px] shrink-0 w-[343px]" data-node-id="95:36991">
          <div className="absolute h-[86px] left-0 top-[2.52px] w-[169px]" data-node-id="95:36992">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle346241894} />
          </div>
          <div className="absolute h-[51px] left-px top-[2px] w-[119px]" data-node-id="95:36993">
            <div className="absolute inset-[-18.06%_-7.94%_-17.65%_-7.98%]">
              <img alt="" className="block max-w-none size-full" src={imgVector4390} />
            </div>
          </div>
          <div className="absolute h-[148px] left-0 top-0 w-[343px]" data-node-id="95:36994">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle346241893} />
          </div>
          <p className="[word-break:break-word] absolute font-['FZLanTingHeiS-DB1-GBK:Regular'] leading-[normal] left-[16px] not-italic text-[#506083] text-[16px] top-[14.52px] whitespace-nowrap" data-node-id="95:36995">
            想了解更多
          </p>
          <div className="absolute h-[107px] left-0 top-[41px] w-[102px]" data-node-id="95:36996" data-name="IP+云">
            <div className="absolute contents left-[-92.5px] top-[7.52px]" data-node-id="95:36997" data-name="云层">
              <div className="absolute flex h-[20.262px] items-center justify-center left-[64px] top-[76.47px] w-[24.284px]" data-node-id="95:36998">
                <div className="flex-none rotate-[35.7deg]">
                  <div className="h-[7.162px] relative w-[24.756px]">
                    <div className="absolute inset-[-52.21%_-15.1%]">
                      <img alt="" className="block max-w-none size-full" src={imgEllipse251405} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute h-[110.988px] left-[-29.99px] top-[7.52px] w-[168.449px]" data-node-id="95:36999">
                <div className="absolute inset-[-88.65%_-58.41%]">
                  <img alt="" className="block max-w-none size-full" src={imgEllipse251397} />
                </div>
              </div>
              <div className="absolute h-[103.897px] left-[-89.13px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-3.588px_22.131px] mask-size-[208.238px_130.342px] top-[25.81px] w-[194.413px]" data-node-id="95:37001" style={{ maskImage: `url("${imgImage6346919}")` }} data-name="image 6346919">
                <div aria-hidden className="absolute inset-0 pointer-events-none">
                  <img alt="" className="absolute max-w-none object-cover size-full" src={imgImage6346920} />
                  <img alt="" className="absolute max-w-none object-cover size-full" src={imgImage6346920} />
                  <img alt="" className="absolute max-w-none object-cover size-full" src={imgImage6346920} />
                </div>
              </div>
              <div className="absolute h-[103.897px] left-[-89.13px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-3.588px_22.131px] mask-size-[208.238px_130.342px] top-[25.81px] w-[194.413px]" data-node-id="95:37002" style={{ maskImage: `url("${imgImage6346919}")` }} data-name="image 6346920">
                <div aria-hidden className="absolute inset-0 pointer-events-none">
                  <img alt="" className="absolute max-w-none object-cover size-full" src={imgImage6346920} />
                  <img alt="" className="absolute max-w-none object-cover size-full" src={imgImage6346920} />
                  <img alt="" className="absolute max-w-none object-cover size-full" src={imgImage6346921} />
                </div>
              </div>
              <div className="absolute h-[66.886px] left-[-89.12px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-3.602px_-28.527px] mask-size-[208.238px_130.342px] top-[76.47px] w-[177.408px]" data-node-id="95:37003" style={{ maskImage: `url("${imgImage6346919}")` }}>
                <div className="absolute inset-[-13.36%_-5.04%]">
                  <img alt="" className="block max-w-none size-full" src={imgGroup2053140532} />
                </div>
              </div>
              <div className="-translate-x-1/2 absolute h-[160.971px] left-[calc(50%-35.09px)] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-17.719px_-48.79px] mask-size-[208.238px_130.342px] top-[96.74px] w-[181.831px]" data-node-id="95:37007" style={{ maskImage: `url("${imgImage6346919}")` }}>
                <div className="absolute inset-[-10.95%_-9.7%]">
                  <img alt="" className="block max-w-none size-full" src={imgRectangle346242063} />
                </div>
              </div>
            </div>
            <div className="absolute h-[88.947px] left-[0.76px] top-[15.39px] w-[92.096px]" data-node-id="95:37008" data-name="IP">
              <div className="absolute h-[86.961px] left-[-0.02px] top-0 w-[89.754px]" data-node-id="95:37009" data-name="AI背景 1">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAi1} />
              </div>
            </div>
          </div>
          <div className="absolute content-stretch flex gap-[4px] items-center left-[239px] top-[16px]" data-node-id="95:37010">
            <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#999] text-[12px] whitespace-nowrap" data-node-id="95:37011">
              问问白贝壳
            </p>
            <div className="relative shrink-0 size-[24px]" data-node-id="95:37012" data-name="icon_24px/箭头">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Px1} />
            </div>
          </div>
          <div className="absolute content-stretch flex flex-col gap-[8px] items-end left-[105px] top-[56px] w-[222px]" data-node-id="95:37013">
            <div className="backdrop-blur-[10px] border border-[#f0f2f5] border-solid content-stretch flex gap-[4px] items-center pl-[12px] pr-[8px] py-[8px] relative rounded-[26px] shrink-0" data-node-id="95:37014" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 185 34' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(-9.9678 7.3598 -11.751 -4.9004 243.96 -42.5)'><stop stop-color='rgba(238,244,250,1)' offset='0'/><stop stop-color='rgba(255,255,255,0.7)' offset='1'/></radialGradient></defs></svg>\")" }}>
              <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[normal] not-italic relative shrink-0 text-[#506083] text-[11px] text-center whitespace-nowrap" data-node-id="95:37015">
                今晚几点开始睡前准备合适？
              </p>
              <Icon16Px className="relative shrink-0 size-[16px]" />
            </div>
            <div className="backdrop-blur-[10px] border border-[#f0f2f5] border-solid content-stretch flex gap-[4px] items-center pl-[12px] pr-[8px] py-[8px] relative rounded-[26px] shrink-0" data-node-id="95:37017" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 229 34' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(-12.338 7.3598 -14.546 -4.9004 301.98 -42.5)'><stop stop-color='rgba(238,244,250,1)' offset='0'/><stop stop-color='rgba(255,255,255,0.7)' offset='1'/></radialGradient></defs></svg>\")" }}>
              <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[normal] not-italic relative shrink-0 text-[#506083] text-[11px] text-center whitespace-nowrap" data-node-id="95:37018">
                最近总在相近时间醒来，要留意什么？
              </p>
              <Icon16Px className="relative shrink-0 size-[16px]" />
            </div>
          </div>
          <div className="absolute h-[148px] left-0 top-0 w-[343px]" data-node-id="95:37020">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle346241895} />
          </div>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute bg-white content-stretch flex items-center justify-between left-1/2 px-[16px] py-[12px] rounded-[24px] top-[108px] w-[343px]" data-node-id="95:37021">
        <div className="relative shrink-0 size-[16px]" data-node-id="95:37022" data-name="右">
          <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I95:37022;573:65993">
            <div className="-scale-y-100 flex-none">
              <div className="h-[11px] relative w-[5px]">
                <div className="absolute inset-[-3.67%_-8.88%_-3.67%_-4.97%]">
                  <img alt="" className="block max-w-none size-full" src={imgVector49} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[16px] text-center whitespace-nowrap" data-node-id="95:37023">
          2026/08/03
        </p>
        <div className="relative shrink-0 size-[16px]" data-node-id="95:37024" data-name="右">
          <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I95:37024;475:19904">
            <div className="-scale-y-100 flex-none rotate-180">
              <div className="h-[11px] relative w-[5px]">
                <div className="absolute inset-[-3.67%_-8.88%_-3.67%_-4.97%]">
                  <img alt="" className="block max-w-none size-full" src={imgVector51} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col items-start left-0 top-0 w-[375px]" data-node-id="95:37025" data-name="顶部导航">
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I95:37025;3644:78099">
          <div className="h-[44px] relative shrink-0 w-full" data-node-id="I95:37025;3644:78100" data-name="➤Status Bar">
            <div className="absolute contents right-[24px] top-[17px]" data-node-id="I95:37025;3644:78101" data-name="Battery">
              <div className="absolute h-[11px] right-[26px] top-[17px] w-[22px]" data-node-id="I95:37025;3644:78102" data-name="Border (Stroke)">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBorderStroke} />
              </div>
              <div className="absolute h-[4px] right-[24px] top-[21px] w-px" data-node-id="I95:37025;3644:78103" data-name="Cap">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCap} />
              </div>
              <div className="absolute h-[7px] right-[28px] top-[19px] w-[18px]" data-node-id="I95:37025;3644:78104" data-name="Capacity">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCapacity} />
              </div>
            </div>
            <div className="absolute h-[11px] right-[53px] top-[17px] w-[15px]" data-node-id="I95:37025;3644:78105" data-name="Wifi">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWifi} />
            </div>
            <div className="absolute h-[11px] right-[73px] top-[18px] w-[17px]" data-node-id="I95:37025;3644:78106" data-name="Cellular Connection">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCellularConnection} />
            </div>
            <div className="absolute inset-[32.18%_82.4%_24.14%_3.2%] overflow-clip" data-node-id="I95:37025;3644:78107" data-name="Time Style">
              <div className="-translate-y-1/2 absolute h-[11px] left-[12px] right-[14px] top-[calc(50%-1.11px)]" data-node-id="I95:37025;3644:78108" data-name="Time">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTime} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col h-[44px] items-start justify-center px-[16px] py-[3px] relative shrink-0 w-full" data-node-id="I95:37025;3644:78109" data-name="Component 1">
            <div className="content-stretch flex h-[39px] items-center relative shrink-0" data-node-id="I95:37025;3644:78110">
              <div className="content-stretch flex items-center relative shrink-0 w-[72px]" data-node-id="I95:37025;3644:78111">
                <Icon24Px className="flex items-center justify-center relative shrink-0" />
              </div>
              <div className="h-[22px] relative shrink-0 w-[199px]" data-node-id="I95:37025;3644:78113" data-name="Top标题">
                <p className="[word-break:break-word] absolute font-['FZLanTingHei-DB-GBK:Regular'] inset-0 leading-[1.4] not-italic text-[#111] text-[16px] text-center" data-node-id="I95:37025;3644:78113;3644:78076">
                  睡眠报告
                </p>
              </div>
              <div className="content-stretch flex h-[24px] items-center justify-end relative shrink-0 w-[72px]" data-node-id="I95:37025;3644:78114">
                <div className="relative shrink-0 size-[24px]" data-node-id="I95:37025;3644:78116" data-name="icon_24px/服务功能">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Px2} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 h-[34px] left-0 w-[375px]" data-node-id="95:37026" data-name="Home Indicator - On Light">
        <div className="-translate-x-1/2 absolute bg-[#111] bottom-[9px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-node-id="I95:37026;91:442" data-name="Rectangle" />
      </div>
      <div className="absolute bg-[red] h-[47px] left-[326px] opacity-20 top-[40px] w-[42px]" data-node-id="95:37083" />
    </div>
  );
}
