FROM golang:1.27.5-alpine3.25 AS builder

WORKDIR /app

COPY main.go .

RUN go mod init rafaelberlanda/main && \
    CGO_ENABLED=0 go build -trimpath -ldflags="-s -w" main.go
    #CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -trimpath -ldflags="-s -w" main.go

FROM scratch

COPY --from=builder /app/main .

CMD [ "./main" ]